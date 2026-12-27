import {
  Bot,
  ExternalLink,
  Github,
  Home,
  Layers,
  ShieldCheck,
  ShoppingCart
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

function ProjectPreview({ project }) {
  const isGenAxis = project.previewType === 'gen-axis';
  const urlDisplay = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : project.displayDomain;

  return (
    <div className="preview-frame" aria-hidden="true">
      <div className="preview-topbar">
        <div className="window-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="preview-url">{urlDisplay}</span>
      </div>

      {isGenAxis ? (
        <div className="preview-body preview-genaxis">
          <div className="preview-mini-card">
            <ShoppingCart />
            <div>
              <strong>Storefront &amp; Cart</strong>
              <span>Redux Toolkit State</span>
            </div>
          </div>
          <div className="preview-mini-card accent">
            <Bot />
            <div>
              <strong>LLM Assistant</strong>
              <span>Context-Aware Recs</span>
            </div>
          </div>
          <div className="preview-flow-bar">
            <span>React</span>
            <span>&rarr;</span>
            <span>JWT REST API</span>
            <span>&rarr;</span>
            <span>MongoDB</span>
          </div>
        </div>
      ) : (
        <div className="preview-body preview-primestay">
          <div className="preview-mini-card">
            <Home />
            <div>
              <strong>Stay Listings</strong>
              <span>React.js &amp; PostgreSQL</span>
            </div>
          </div>
          <div className="preview-mini-card accent-cyan">
            <ShieldCheck />
            <div>
              <strong>OTP &amp; RBAC</strong>
              <span>Guest / Host Auth</span>
            </div>
          </div>
          <div className="preview-flow-bar">
            <span>Routes</span>
            <span>&rarr;</span>
            <span>Controllers</span>
            <span>&rarr;</span>
            <span>Models / Views</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">03 // Featured Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Full-stack web applications engineered with clean backend architecture, secure
            authentication workflows, and modern AI integrations.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => {
            const hasLiveUrl = Boolean(project.liveUrl);
            const hasRepoUrl = Boolean(project.repoUrl);
            const codeHref = hasRepoUrl ? project.repoUrl : PROFILE.githubUrl;

            return (
              <article key={project.id} className="project-card reveal">
                <div
                  className={`project-banner ${
                    project.accent === 'emerald' ? 'banner-emerald' : 'banner-cyan'
                  }`}
                >
                  <div className="project-banner-top">
                    <span className="project-badge">{project.badge}</span>
                    <span className="project-index">{project.index}</span>
                  </div>
                  <h3 className="project-name">{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>

                  <ProjectPreview project={project} />
                </div>

                <div className="project-body">
                  <div className="project-meta-line">
                    <span className="project-role-tag">{project.role}</span>
                    <span className={`project-status-dot${hasLiveUrl ? ' is-live' : ''}`}>
                      {hasLiveUrl ? 'Live' : 'Portfolio Build'}
                    </span>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <ul className="project-highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="chip-group project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {hasLiveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <ExternalLink aria-hidden="true" />
                        <span>Live Website</span>
                      </a>
                    )}

                    <button
                      type="button"
                      className={`btn ${hasLiveUrl ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                      onClick={() => onSelectProject(project)}
                    >
                      <Layers aria-hidden="true" />
                      <span>Architecture</span>
                    </button>

                    <a
                      href={codeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Github aria-hidden="true" />
                      <span>{hasRepoUrl ? 'Source Code' : 'GitHub Profile'}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
