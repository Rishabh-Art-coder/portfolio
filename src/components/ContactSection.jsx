import { useState } from 'react';
import { Download, ExternalLink, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ onNotify }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ text: '', isError: false });

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`Copied: ${value}`);
    } catch {
      onNotify(`Ready to copy: ${value}`);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setStatus({ text: 'Please complete your name, email, and message.', isError: true });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ text: 'Please enter a valid email address.', isError: true });
      return;
    }

    setStatus({ text: 'Opening your email client with a pre-filled draft...', isError: false });
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Email draft ready');
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">05 // Connect</span>
          <h2 className="section-title">Let&rsquo;s Build Something Together</h2>
          <p className="section-subtitle">
            Hiring for a Full Stack / MERN Developer internship or entry-level software engineering
            role? Reach out directly or download my resume below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card reveal">
            <h3>Direct Contact</h3>
            <p className="contact-lead">
              Based in <strong>{PROFILE.location}</strong>. Available for full-stack development
              roles, internships, and collaborative engineering projects.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-item-meta">
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(PROFILE.email)}
                  aria-label="Copy email address"
                >
                  Copy
                </button>
              </div>

              <div className="contact-item">
                <div className="contact-item-meta">
                  <span className="contact-label">Phone</span>
                  <a href={`tel:${PROFILE.phone.replace(/-/g, '')}`} className="contact-value">
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy(PROFILE.phone)}
                  aria-label="Copy phone number"
                >
                  Copy
                </button>
              </div>

              <div className="contact-item">
                <div className="contact-item-meta">
                  <span className="contact-label">GitHub</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value"
                  >
                    {PROFILE.githubHandle}
                  </a>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copy-btn copy-btn-link"
                >
                  Visit
                  <ExternalLink aria-hidden="true" />
                </a>
              </div>

              <div className="contact-item">
                <div className="contact-item-meta">
                  <span className="contact-label">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value"
                  >
                    {PROFILE.linkedinHandle}
                  </a>
                </div>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copy-btn copy-btn-link"
                >
                  Visit
                  <ExternalLink aria-hidden="true" />
                </a>
              </div>

              <div className="contact-item">
                <div className="contact-item-meta">
                  <span className="contact-label">LeetCode</span>
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value"
                  >
                    {PROFILE.leetcodeHandle}
                  </a>
                </div>
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copy-btn copy-btn-link"
                >
                  Visit
                  <ExternalLink aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="contact-resume-row">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn btn-secondary btn-block"
              >
                <Download aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            <h3>Send a Quick Message</h3>
            <div className="form-field">
              <label htmlFor="sender-name">Your Name</label>
              <input
                type="text"
                id="sender-name"
                name="name"
                placeholder="Jane Doe"
                value={formState.name}
                onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="sender-email">Your Email</label>
              <input
                type="email"
                id="sender-email"
                name="email"
                placeholder="jane@company.com"
                value={formState.email}
                onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="sender-message">Message</label>
              <textarea
                id="sender-message"
                name="message"
                rows={4}
                placeholder="Hi Rishabh, we'd love to connect about..."
                value={formState.message}
                onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              <Send aria-hidden="true" />
              <span>Compose Email Draft</span>
            </button>
            <p className="form-helper">
              Opens your default email app pre-filled with this message. No third-party tracking.
            </p>
            <p
              className={`form-status${status.isError ? ' error' : ''}`}
              role="status"
              aria-live="polite"
            >
              {status.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
