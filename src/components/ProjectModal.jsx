import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { architectureModal } = project;
  const hasLiveUrl = Boolean(project.liveUrl);
  const hasRepoUrl = Boolean(project.repoUrl);
  const codeHref = hasRepoUrl ? project.repoUrl : PROFILE.githubUrl;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">{architectureModal.eyebrow}</span>
            <h3 id="modal-title">{project.title}</h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <p>{architectureModal.summary}</p>

          <h4 className="modal-section-title">Architecture &amp; Implementation Highlights</h4>
          <ul className="modal-list">
            {architectureModal.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <h4 className="modal-section-title">Technologies Used</h4>
          <div className="chip-group">
            {architectureModal.stack.map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink aria-hidden="true" />
                <span>Open Live Website</span>
              </a>
            )}
            <a
              href={codeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <Github aria-hidden="true" />
              <span>{hasRepoUrl ? 'View Source Code' : 'GitHub Profile'}</span>
            </a>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
