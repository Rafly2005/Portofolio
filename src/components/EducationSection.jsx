import { EDUCATION } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="pendidikan" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">04 // Riwayat Pendidikan</span>
          <h2 className="section-title">Perjalanan akademik di Surabaya.</h2>
          <p className="section-subtitle">
            Latar belakang pendidikan formal yang membentuk dasar logika pemrograman dan pemahaman rekayasa perangkat lunak saya saat ini.
          </p>
        </div>

        <ol className="timeline-list">
          {EDUCATION.map((item, idx) => (
            <li
              key={item.institution}
              className={`timeline-item reveal ${idx === 0 ? 'is-current' : ''}`}
            >
              <div className="timeline-head">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-status">{item.status}</span>
              </div>
              <h3 className="timeline-title">{item.institution}</h3>
              <p className="timeline-program">{item.program}</p>
              <p className="timeline-desc">{item.details}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
