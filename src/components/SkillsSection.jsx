import { SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="keahlian" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">02 // Kemampuan &amp; Tech Stack</span>
          <h2 className="section-title">Perangkat yang saya gunakan dalam pengembangan.</h2>
          <p className="section-subtitle">
            Kombinasi Dari Teknologi Frontend Modern, pemrograman server-side PHP &amp; MySQL, serta perkakas kolaborasi yang aktif saya pakai di proyek kuliah maupun eksplorasi mandiri.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="skill-card reveal">
              <span className="skill-code">{group.code}</span>
              <h3 className="skill-title">{group.title}</h3>
              <p className="skill-summary">{group.summary}</p>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="tag-pill">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
