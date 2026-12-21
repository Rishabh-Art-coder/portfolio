import { useState } from 'react';
import { SKILL_FILTERS, SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === activeFilter);

  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">02 // Technical Toolkit</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Filter by layer to inspect my frontend, backend, database, core computer science,
            deployment, and collaboration stack.
          </p>
        </div>

        <div className="skill-filters reveal" role="tablist" aria-label="Skill categories">
          {SKILL_FILTERS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`filter-tab${isActive ? ' active' : ''}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="skills-grid" id="skills-grid">
          {visibleGroups.map((group) => (
            <div key={group.id} className="skill-card">
              <div className="skill-card-head">
                <span className="skill-tag">{group.tag}</span>
                <span className="skill-count">{group.items.length}</span>
              </div>
              <h3>{group.title}</h3>
              <div className="chip-group">
                {group.items.map((item) => (
                  <span key={item} className="tech-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
