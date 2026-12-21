import { Award, GraduationCap, Users } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, WORKSHOPS } from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section className="section section-alt" id="credentials">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">04 // Academic &amp; Credentials</span>
          <h2 className="section-title">Education, Certifications &amp; Workshops</h2>
          <p className="section-subtitle">
            Academic progression in Computer Science Engineering alongside verified industry training and hackathons.
          </p>
        </div>

        <div className="credentials-layout">
          <div className="credential-panel reveal">
            <h3 className="panel-title">
              <GraduationCap aria-hidden="true" />
              Education
            </h3>
            <div className="timeline">
              {EDUCATION.map((item) => (
                <div key={item.degree} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-content">
                    <span className="timeline-period">{item.period}</span>
                    <h4>{item.degree}</h4>
                    <p className="timeline-org">{item.institution}</p>
                    <span className="score-badge">{item.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="credential-stack">
            <div className="credential-panel reveal">
              <h3 className="panel-title">
                <Award aria-hidden="true" />
                Certifications
              </h3>
              <ul className="cert-list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title} className="cert-item">
                    <div>
                      <strong>{cert.title}</strong>
                      <span>{cert.issuer}</span>
                    </div>
                    <span className="cert-badge">{cert.tag}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="credential-panel reveal">
              <h3 className="panel-title">
                <Users aria-hidden="true" />
                Workshops &amp; Activities
              </h3>
              <ul className="cert-list">
                {WORKSHOPS.map((item) => (
                  <li key={item.title} className="cert-item">
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.issuer}</span>
                    </div>
                    <span className="cert-badge">{item.tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
