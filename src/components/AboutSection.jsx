import { Code2, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { ENGINEERING_PILLARS } from '../data/portfolioData';

const ICONS = {
  mern: Layers,
  mvc: ShieldCheck,
  llm: Cpu,
  cs: Code2
};

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">01 // Professional Summary</span>
          <h2 className="section-title">Engineering Scalable Web Applications</h2>
          <p className="section-subtitle">
            Strong foundation in Core Java, Data Structures &amp; Algorithms, OOPs, and SQL focused on
            delivering clean, maintainable code in Agile engineering environments.
          </p>
        </div>

        <div className="pillars-grid">
          {ENGINEERING_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id] || Layers;
            return (
              <article key={pillar.id} className="pillar-card reveal">
                <div className="pillar-icon">
                  <Icon aria-hidden="true" />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
