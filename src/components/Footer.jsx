import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name} &bull; {PROFILE.role}
        </p>
        <div className="footer-links">
          <a href="#top">Back to Top</a>
          <a href={PROFILE.resumeUrl} download={PROFILE.resumeFileName}>
            Resume PDF
          </a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.leetcodeUrl} target="_blank" rel="noopener noreferrer">
            LeetCode
          </a>
        </div>
      </div>
    </footer>
  );
}
