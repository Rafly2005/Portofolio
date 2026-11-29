import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="tentang" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">01 // Profil &amp; Pendekatan</span>
          <h2 className="section-title">Dari fondasi web statis ke aplikasi terstruktur.</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy reveal">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="principles-list">
            {PROFILE.principles.map((item) => (
              <article key={item.index} className="principle-card reveal">
                <span className="principle-index">{item.index}</span>
                <div>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
