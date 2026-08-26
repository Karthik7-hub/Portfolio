import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ContactScene = () => {
  const { profile } = usePortfolio();
  const contact = profile?.contact || {};
  const [copied, setCopied] = useState(false);
  const email = contact.email || 'vkarthik4321@gmail.com';

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="the-last-desk-scene">
      
      {/* Top Header HUD */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div className="scene-header" style={{ marginBottom: 0 }}>
          <span className="scene-index">{profile?.sections?.contact?.index || contact.index || '08'} / {profile?.sections?.contact?.header || 'CONCLUSION'}</span>
          <span className="scene-category">{profile?.sections?.contact?.category || 'THE LAST DESK // PHYSICAL WORKSPACE'}</span>
        </div>
      </div>

      {/* Main Single-Viewport Physical Desk Surface */}
      <div className="desk-surface-viewport">
        <div className="desk-workspace-stage">
          
          {/* Ambient Directional Desk Lamp Lighting & Vignette */}
          <div className="desk-lamp-light" />
          <div className="desk-grain-overlay" />

          {/* Desk Surface Registration Crosshairs */}
          <span className="desk-surface-mark top-left">+</span>
          <span className="desk-surface-mark top-right">+</span>
          <span className="desk-surface-mark bottom-left">+</span>
          <span className="desk-surface-mark bottom-right">+</span>

          {/* =========================================================
              OBJECT 1: SECONDARY PAPER SCRAP (Working Notes under main sheet)
              ========================================================= */}
          <div className="desk-scrap-sheet scrap-one">
            <span className="scrap-tag">{contact.notesTag || 'NOTES // LOG'}</span>
            <p className="scrap-text" style={{ whiteSpace: 'pre-line' }}>
              {contact.notesLog || '• Auction timers synced\n• FAISS embeddings verified\n• learn by building'}
            </p>
          </div>

          {/* =========================================================
              OBJECT 2: SMALL CODE INDEX SLIP
              ========================================================= */}
          <div className="desk-scrap-sheet scrap-two">
            <span className="scrap-mono-code">SPECIMEN // {profile?.brandYear || contact.callingCard?.year || '2026'}</span>
            <span className="scrap-title">{profile?.name || 'Vana Karthik'}</span>
          </div>

          {/* =========================================================
              OBJECT 3: PRIMARY ARTIFACT — THE FINAL DESK NOTE
              ========================================================= */}
          <div className="desk-main-paper">
            
            {/* Top-Right Dog-Eared Folded Corner */}
            <div className="note-folded-corner" />

            {/* Paper Texture Lighting & Crease Overlay */}
            <div className="note-crease-overlay" />
            
            {/* Note Header / Date */}
            <div className="note-top-header">
              <span className="note-mono-stamp">
                {profile?.location ? profile.location.split(',')[0].trim().toUpperCase() : 'SRIKAKULAM'} // {profile?.brandYear || contact.callingCard?.year || '2026'}
              </span>
              <span className="note-pin-mark">+</span>
            </div>

            {/* Main Headline (Refined Editorial Serif) */}
            <div className="note-content-body">
              <h2 className="note-main-heading">
                {contact.heading || "Have a problem? Give me one."}
              </h2>

              <p className="note-lead-prose">
                {contact.subtext || "Whether you have an interesting challenge to solve, want to collaborate on a project, or just want to say hi—drop me an email."}
              </p>
            </div>

            {/* Handwritten Annotation & Direct Email */}
            <div className="note-contact-section">
              
              {/* Handwritten Cursive Callout */}
              <div className="note-handwritten-callout">
                <span className="handwritten-text">{contact.handwrittenNote || 'drop me a line'}</span>
                <svg className="handwritten-arrow-svg" viewBox="0 0 45 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10C12 11 30 13 40 5M40 5L33 3M40 5L36 12" stroke="#111113" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Refined Direct Email Row on Paper */}
              <div className="note-email-strip">
                <a href={`mailto:${email}`} className="note-email-text">
                  {email}
                </a>

                <button 
                  type="button" 
                  className="note-copy-pill" 
                  onClick={handleCopy}
                  title="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={12} color="#4ade80" />
                      <span className="handwritten-copied">copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Hand-drawn Pen Underline */}
              <svg className="note-pen-underline-svg" viewBox="0 0 380 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 5C70 3 220 6 376 3" stroke="#111113" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.35" />
              </svg>

            </div>

            {/* Printed Social Coordinates */}
            <div className="note-social-footer">
              <div className="note-social-links">
                {(contact.socials || []).map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="note-social-item"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight size={11} className="social-arrow" />
                  </a>
                ))}
              </div>

              <span className="note-colophon-stamp">
                {contact.colophon || `${profile?.name || 'Vana Karthik'} — 2026`}
              </span>
            </div>

          </div>

          {/* =========================================================
              OBJECT 4: THE DESIGNER'S PEN (Lying diagonally on the desk)
              ========================================================= */}
          <div className="desk-pen-artifact">
            <div className="pen-body">
              <div className="pen-clip" />
              <div className="pen-grip-lines" />
              <div className="pen-tip" />
            </div>
            <div className="pen-cast-shadow" />
          </div>

          {/* =========================================================
              OBJECT 5: TACTILE PAPER CALLING CARD (Paper Craft Theme)
              ========================================================= */}
          <div className="desk-paper-calling-slip">
            <div className="calling-card-brass-eyelet" />
            <div className="calling-card-header">
              <span className="calling-card-tag">{contact.callingCard?.tag || 'STUDIO DISPATCH'}</span>
              <span className="calling-card-year">{contact.callingCard?.year || '2026'}</span>
            </div>
            
            <div className="calling-card-body">
              <span className="calling-card-role">{contact.callingCard?.role || 'Design & Systems'}</span>
              <span className="calling-card-direct">{contact.callingCard?.direct || 'Direct Inquiry Line'}</span>
            </div>

            <a 
              href={`mailto:${email}`} 
              className="calling-card-action-btn"
              title="Compose Email"
            >
              <span>{contact.callingCard?.buttonText || 'Mail Dispatch'}</span>
              <ArrowUpRight size={12} />
            </a>
          </div>

        </div>
      </div>

      {/* Quiet Bottom Horizon */}
      <div className="content-constrained" style={{ width: '100%', zIndex: 30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '0.65rem' }}>
          <span className="caption-text">{profile?.sections?.contact?.footer || 'END OF MONOGRAPH // THE LAST DESK'}</span>
          <span className="caption-text">{profile?.sections?.contact?.hint || 'SCROLL TOP TO RESTART ↑'}</span>
        </div>
      </div>

    </section>
  );
};
