import { useEffect, useState } from 'react';
import { ArrowRight, Mail, ChevronRight } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import HeroParticleBackground from './HeroParticleBackground';

export default function HeroSection({ onSelectProject, theme }) {
  const [dossierTab, setDossierTab] = useState('ringkasan');
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
  }, [PROFILE.avatarUrl]);

  const showAvatar = Boolean(PROFILE.avatarUrl) && !avatarFailed;

  return (
    <section id="top" className="hero-section">
      <HeroParticleBackground theme={theme} />
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <p className="hero-name">{PROFILE.name}</p>

          <h1 className="hero-title">
            Membangun antarmuka web yang <span className="hero-title-accent">terstruktur</span>, cepat, dan mudah digunakan.
          </h1>

          <p className="hero-summary">{PROFILE.heroSummary}</p>

          <div className="hero-cta-row">
            <a href="#proyek" className="btn btn-primary">
              Jelajahi Proyek
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/Rafly2005"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GithubIcon size={17} />
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="btn btn-ghost">
              <Mail size={17} aria-hidden="true" />
              Email
            </a>
          </div>

          <div className="hero-meta-strip">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Domisili</span>
              <span className="hero-meta-value">{PROFILE.location}</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Institusi</span>
              <span className="hero-meta-value">ITATS — Teknik Informatika</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Fokus Utama</span>
              <span className="hero-meta-value">React &amp; PHP Fullstack</span>
            </div>
          </div>
        </div>

        <aside className="dossier-card" aria-label="Ringkasan profil Rafly Rizky Pratama">
          <div className="dossier-topbar">
            <span className="dossier-code">DOSSIER // 01</span>
            <div className="dossier-tabs" role="tablist" aria-label="Tampilan dossier">
              <button
                id="tab-ringkasan"
                type="button"
                role="tab"
                aria-selected={dossierTab === 'ringkasan'}
                aria-controls="panel-dossier"
                className={`dossier-tab ${dossierTab === 'ringkasan' ? 'is-active' : ''}`}
                onClick={() => setDossierTab('ringkasan')}
              >
                Ringkasan
              </button>
              <button
                id="tab-karya"
                type="button"
                role="tab"
                aria-selected={dossierTab === 'karya'}
                aria-controls="panel-dossier"
                className={`dossier-tab ${dossierTab === 'karya' ? 'is-active' : ''}`}
                onClick={() => setDossierTab('karya')}
              >
                Karya Inti
              </button>
            </div>
          </div>

          <div className="dossier-identity">
            <div className="dossier-monogram" aria-hidden={!showAvatar}>
              {showAvatar ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={`Foto profil ${PROFILE.name}`}
                  className="dossier-avatar-img"
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                PROFILE.monogram || 'RP'
              )}
            </div>
            <div>
              <h2 className="dossier-name">{PROFILE.name}</h2>
              <p className="dossier-role">{PROFILE.role}</p>
            </div>
          </div>

          <div
            id="panel-dossier"
            role="tabpanel"
            aria-labelledby={dossierTab === 'ringkasan' ? 'tab-ringkasan' : 'tab-karya'}
          >
            {dossierTab === 'ringkasan' ? (
              <div className="dossier-spec-list">
                <div className="dossier-spec-row">
                  <span className="dossier-spec-key">Kampus</span>
                  <span className="dossier-spec-val">ITATS Surabaya</span>
                </div>
                <div className="dossier-spec-row">
                  <span className="dossier-spec-key">Akademik</span>
                  <span className="dossier-spec-val">Semester 5</span>
                </div>
                <div className="dossier-spec-row">
                  <span className="dossier-spec-key">Stack Frontend</span>
                  <span className="dossier-spec-val">React, Vite, Tailwind, CSS3</span>
                </div>
                <div className="dossier-spec-row">
                  <span className="dossier-spec-key">Stack Backend</span>
                  <span className="dossier-spec-val">PHP, MySQL</span>
                </div>
              </div>
            ) : (
              <div className="dossier-project-mini-list">
                {PROJECTS.slice(0, 3).map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    className="dossier-project-mini"
                    onClick={() => onSelectProject(project)}
                  >
                    <span>
                      <span className="dossier-project-mini-title">{project.title}</span>
                      <span className="dossier-project-mini-sub">
                        {project.category} · {project.year}
                      </span>
                    </span>
                    <ChevronRight size={17} aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="dossier-footer-bar">
            <span>Surabaya · @Rafly2005</span>
            <a href="#kontak" className="dossier-link">
              Diskusi Proyek
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
