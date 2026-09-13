/**
 * EMERGENCY_WRITING_FALLBACK (formerly mockWriting)
 * 
 * ARCHITECTURAL NOTICE:
 * The single source of truth for all Writing & Notes articles is the blog project:
 * blog.karthikvana.me (driven by markdown files in Blogs/src/content/posts/*.md).
 * 
 * This dataset serves strictly as an emergency UI safety net if the portfolio server
 * or network is completely unavailable on cold boot. It must NEVER be treated as
 * primary or active blog data.
 */
export const EMERGENCY_WRITING_FALLBACK = {
  sectionTitle: "Writing & Notes",
  index: "07",
  lead: "Field notes, reflections, and lessons learned from building software and solving problems.",
  articles: [
    {
      id: "how-i-got-placed",
      number: "01",
      title: "I Don’t Know How, but Somehow Got Placed :)",
      publication: "Personal",
      date: "September 08, 2026",
      readTime: "33 min read",
      excerpt: "A broken sleep cycle, 20 missing resume copies, an ant crawling inside a cube, and how a day that began in total chaos ended with an offer letter.",
      topics: ["Personal", "Reflections", "Writing"],
      url: "https://blog.karthikvana.me/blog/how-i-got-placed",
      slug: "how-i-got-placed"
    },
    {
      id: "first-ai-interview",
      number: "02",
      title: "My First Interview with an AI :)",
      publication: "Personal",
      date: "September 07, 2026",
      readTime: "9 min read",
      excerpt: "If you say hello, it hears goodbye. A broken sleep cycle, an AI interviewer named Anushka, and transcribing O(n) as 'wow of new'.",
      topics: ["Personal", "Reflections", "Writing"],
      url: "https://blog.karthikvana.me/blog/first-ai-interview",
      slug: "first-ai-interview"
    },
    {
      id: "first-gd",
      number: "03",
      title: "I Didn’t Expect My First GD to Be This Fun :)",
      publication: "Personal",
      date: "August 29, 2026",
      readTime: "4 min read",
      excerpt: "My first OA clearance, a broken pencil, accidentally choosing the neutral side, and a surprisingly fun Group Discussion.",
      topics: ["Personal", "Reflections", "Writing"],
      url: "https://blog.karthikvana.me/blog/first-gd",
      slug: "first-gd"
    },
    {
      id: "a-day-ill-remember-in-varanasi",
      number: "04",
      title: "A Day I'll Always Remember in Varanasi",
      publication: "Personal",
      date: "March 7, 2026",
      readTime: "10 min read",
      excerpt: "What was meant to be a simple day of exploring Varanasi turned into a funny, exhausting, and unforgettable comedy of errors.",
      topics: ["Personal", "Reflections", "Writing"],
      url: "https://blog.karthikvana.me/blog/a-day-ill-remember-in-varanasi",
      slug: "a-day-ill-remember-in-varanasi"
    }
  ]
};

// Aliased for backward compatibility with existing imports
export const mockWriting = EMERGENCY_WRITING_FALLBACK;
