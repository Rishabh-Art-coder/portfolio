import {
  ArrowRight,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="hero section" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-content reveal">
          <div className="status-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&rsquo;m <span className="gradient-text">{PROFILE.name}</span>
          </h1>
          <p className="hero-role">{PROFILE.role}</p>

          <p className="hero-summary">
            Final-year Computer Science student specializing in the <strong>MERN stack</strong> and{' '}
            <strong>Redux Toolkit</strong>. I architect clean MVC backend systems, engineer secure
            JWT &amp; OTP-authenticated RESTful APIs with RBAC, and integrate{' '}
            <strong>Large Language Models (LLMs)</strong> into scalable web applications.
          </p>

          <div className="hero-meta">
            <span className="meta-chip">
              <MapPin aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span className="meta-chip">
              <GraduationCap aria-hidden="true" />
              {PROFILE.educationBadge}
            </span>
          </div>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-secondary"
            >
              <Download aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="social-row">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label={`GitHub profile: ${PROFILE.githubHandle}`}
              title={PROFILE.githubHandle}
            >
              <Github aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label={`LinkedIn profile: ${PROFILE.linkedinHandle}`}
              title={PROFILE.linkedinHandle}
            >
              <Linkedin aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label={`LeetCode profile: ${PROFILE.leetcodeHandle}`}
              title={PROFILE.leetcodeHandle}
            >
              <Code2 aria-hidden="true" />
              <span>LeetCode</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="social-pill"
              aria-label={`Email: ${PROFILE.email}`}
              title={PROFILE.email}
            >
              <Mail aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <aside className="hero-card reveal" aria-label="Developer Profile Summary">
          <div className="code-card">
            <div className="code-card-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="code-filename">developer.profile.json</span>
            </div>
            <pre className="code-block">
              <code>
                {`{\n  `}
                <span className="key">&quot;name&quot;</span>
                {`: `}
                <span className="str">&quot;Rishabh Malviya&quot;</span>
                {`,\n  `}
                <span className="key">&quot;role&quot;</span>
                {`: `}
                <span className="str">&quot;Full Stack / MERN Developer&quot;</span>
                {`,\n  `}
                <span className="key">&quot;location&quot;</span>
                {`: `}
                <span className="str">&quot;Bhopal, India&quot;</span>
                {`,\n  `}
                <span className="key">&quot;stack&quot;</span>
                {`: [\n    `}
                <span className="str">&quot;MongoDB&quot;</span>
                {`, `}
                <span className="str">&quot;Express.js&quot;</span>
                {`,\n    `}
                <span className="str">&quot;React.js&quot;</span>
                {`, `}
                <span className="str">&quot;Node.js&quot;</span>
                {`, `}
                <span className="str">&quot;Redux&quot;</span>
                {`\n  ],\n  `}
                <span className="key">&quot;core&quot;</span>
                {`: [`}
                <span className="str">&quot;Java&quot;</span>
                {`, `}
                <span className="str">&quot;DSA&quot;</span>
                {`, `}
                <span className="str">&quot;OOPs&quot;</span>
                {`, `}
                <span className="str">&quot;SQL&quot;</span>
                {`],\n  `}
                <span className="key">&quot;aiIntegration&quot;</span>
                {`: `}
                <span className="str">&quot;AI Integration & LLM Prompting&quot;</span>
                {`,\n  `}
                <span className="key">&quot;education&quot;</span>
                {`: {\n    `}
                <span className="key">&quot;degree&quot;</span>
                {`: `}
                <span className="str">&quot;B.Tech CSE (2023-2027)&quot;</span>
                {`,\n    `}
                <span className="key">&quot;cgpa&quot;</span>
                {`: `}
                <span className="num">8.25</span>
                {`\n  }\n}`}
              </code>
            </pre>
            <div className="code-card-footer">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <span className="stat-val">{stat.value}</span>
                  <span className="stat-lbl">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
