class BlogFeedService {
  constructor() {
    this.cachedArticles = null;
    this.lastFetched = 0;
    this.inflightPromise = null;

    // 10 minutes cache TTL by default
    this.cacheTtlMs = parseInt(process.env.BLOG_CACHE_TTL_MS, 10) || 10 * 60 * 1000;
    this.feedUrl = process.env.BLOG_FEED_URL || 'https://blog.karthikvana.me/feed.json';
    this.timeoutMs = parseInt(process.env.BLOG_TIMEOUT_MS, 10) || 4000;
  }

  /**
   * Sorts raw feed items reverse-chronologically and formats them into portfolio articles
   */
  normalizeArticles(rawItems) {
    if (!Array.isArray(rawItems)) return [];

    // Parse date helper
    const parseDateValue = (item) => {
      if (item.publishedAt) {
        const d = new Date(item.publishedAt);
        if (!isNaN(d.getTime())) return d.getTime();
      }
      if (item.date) {
        const d = new Date(item.date);
        if (!isNaN(d.getTime())) return d.getTime();
      }
      return 0;
    };

    // Sort newest -> oldest
    const sorted = [...rawItems].sort((a, b) => parseDateValue(b) - parseDateValue(a));

    return sorted.map((item, index) => {
      const slug = item.slug || item.id || `post-${index + 1}`;
      const canonicalUrl = item.url || `https://blog.karthikvana.me/blog/${slug}`;

      // Topics/tags normalization
      let topics = [];
      if (Array.isArray(item.tags) && item.tags.length > 0) {
        topics = item.tags;
      } else if (Array.isArray(item.topics) && item.topics.length > 0) {
        topics = item.topics;
      } else if (item.category) {
        topics = [item.category];
      } else {
        topics = ['Engineering'];
      }

      // Date normalization
      let displayDate = item.date || 'Recent';
      if (!item.date && item.publishedAt) {
        try {
          displayDate = new Date(item.publishedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
        } catch {
          displayDate = 'Recent';
        }
      }

      return {
        id: slug,
        slug,
        number: String(index + 1).padStart(2, '0'),
        title: item.title || 'Untitled Field Note',
        publication: item.category || 'Engineering Notes',
        date: displayDate,
        readTime: item.readTime || '5 min read',
        excerpt: item.excerpt || 'Technical notes, reflections, and insights from building software systems.',
        topics,
        url: canonicalUrl,
        order: item.order ?? (index + 1),
        pinned: Boolean(item.pinned),
      };
    });
  }

  /**
   * Merges admin custom ordering and pinned status from MongoDB onto articles
   */
  async applyAdminOrdering(articles) {
    try {
      const { Article } = await import('../models/Article.js');
      const dbArticles = await Article.find({ status: 'published' }).lean();
      if (!dbArticles || !dbArticles.length) return articles;

      const dbMap = new Map(dbArticles.map((a) => [a.slug, a]));

      const merged = articles.map((a, i) => {
        const dbItem = dbMap.get(a.slug);
        return {
          ...a,
          pinned: dbItem?.pinned ?? false,
          order: dbItem?.order ?? (i + 1),
        };
      });

      // Sort: pinned first (true > false), then by custom order, then by date
      merged.sort((a, b) => {
        if (a.pinned !== b.pinned) {
          return a.pinned ? -1 : 1;
        }
        return (a.order || 0) - (b.order || 0);
      });

      // Recalculate dynamic numbering 01, 02, 03... following the sorted order
      return merged.map((item, idx) => ({
        ...item,
        number: String(idx + 1).padStart(2, '0'),
      }));
    } catch {
      return articles;
    }
  }

  /**
   * Persists synchronized articles to MongoDB Atlas as a persistent cache,
   * without overwriting existing admin pins or custom order positions.
   */
  async persistToMongo(articles) {
    try {
      const { Article } = await import('../models/Article.js');
      for (let i = 0; i < articles.length; i++) {
        const a = articles[i];
        await Article.findOneAndUpdate(
          { slug: a.slug },
          {
            $set: {
              slug: a.slug,
              title: a.title,
              publication: a.publication,
              date: a.date,
              readTime: a.readTime,
              excerpt: a.excerpt,
              topics: a.topics,
              url: a.url,
            },
            $setOnInsert: {
              number: a.number,
              order: i + 1,
              pinned: false,
              status: 'published',
            },
          },
          { upsert: true }
        );
      }
    } catch (err) {
      console.warn('[BlogFeedService] MongoDB sync notice:', err.message);
    }
  }

  /**
   * Fallback loader from MongoDB Atlas if remote feed is offline
   */
  async loadFromMongo() {
    try {
      const { Article } = await import('../models/Article.js');
      const docs = await Article.find({ status: 'published' })
        .sort({ pinned: -1, order: 1, createdAt: -1 })
        .lean();

      if (docs && docs.length > 0) {
        return docs.map((d, index) => ({
          id: d.slug,
          slug: d.slug,
          number: String(index + 1).padStart(2, '0'),
          title: d.title,
          publication: d.publication || 'Personal',
          date: d.date || 'Recent',
          readTime: d.readTime || '5 min read',
          excerpt: d.excerpt,
          topics: d.topics || [],
          url: d.url || `https://blog.karthikvana.me/blog/${d.slug}`,
          order: d.order ?? (index + 1),
          pinned: Boolean(d.pinned),
        }));
      }
    } catch (err) {
      console.warn('[BlogFeedService] MongoDB fallback notice:', err.message);
    }
    return null;
  }

  /**
   * Performs the HTTP fetch with timeout and error handling
   */
  async fetchFromRemote() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(this.feedUrl, {
        signal: controller.signal,
        headers: {
          Accept: 'application/json',
          'User-Agent': 'Portfolio-Blog-Synchronizer/1.0',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from ${this.feedUrl}`);
      }

      const json = await response.json();
      const rawItems = Array.isArray(json) ? json : (json.items || []);
      if (!rawItems.length) {
        throw new Error('Received empty items list from blog feed');
      }

      return this.normalizeArticles(rawItems);
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Public accessor: returns latest N normalized articles respecting admin pinning and order.
   */
  async getLatestArticles({ limit = 5 } = {}) {
    const now = Date.now();

    // 1. Return fresh in-memory cache if valid
    if (this.cachedArticles && (now - this.lastFetched < this.cacheTtlMs)) {
      const ordered = await this.applyAdminOrdering(this.cachedArticles);
      return ordered.slice(0, limit);
    }

    // 2. Prevent duplicate parallel requests using inflightPromise
    if (this.inflightPromise) {
      const articles = await this.inflightPromise;
      const ordered = await this.applyAdminOrdering(articles);
      return ordered.slice(0, limit);
    }

    this.inflightPromise = (async () => {
      try {
        const freshArticles = await this.fetchFromRemote();
        this.cachedArticles = freshArticles;
        this.lastFetched = Date.now();
        console.log(`[BlogFeedService] Synchronized ${freshArticles.length} live articles from ${this.feedUrl}`);

        // Keep MongoDB Atlas synchronized without overriding pinned/custom order
        this.persistToMongo(freshArticles);

        return this.cachedArticles;
      } catch (remoteError) {
        console.warn(`[BlogFeedService] Remote feed fetch failed (${remoteError.message}).`);

        // If stale memory cache exists, serve it
        if (this.cachedArticles && this.cachedArticles.length > 0) {
          console.log('[BlogFeedService] Serving stale cached articles during feed outage.');
          return this.cachedArticles;
        }

        // Fallback to MongoDB Atlas persistent records
        const mongoArticles = await this.loadFromMongo();
        if (mongoArticles && mongoArticles.length > 0) {
          console.log(`[BlogFeedService] Loaded ${mongoArticles.length} articles from MongoDB Atlas.`);
          this.cachedArticles = mongoArticles;
          this.lastFetched = Date.now();
          return this.cachedArticles;
        }

        return [];
      } finally {
        this.inflightPromise = null;
      }
    })();

    const rawResult = await this.inflightPromise;
    const orderedResult = await this.applyAdminOrdering(rawResult);
    return orderedResult.slice(0, limit);
  }
}

export const blogFeedService = new BlogFeedService();
