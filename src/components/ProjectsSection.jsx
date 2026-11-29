import { useState } from 'react';
import { Eye } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';
import { GithubIcon } from './Icons';

const CATEGORIES = ['Semua', 'React & UI', 'Fullstack PHP', 'Web Bisnis & Sekolah'];

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredProjects =
    activeCategory === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const featuredProject =
    activeCategory === 'Semua' ? filteredProjects.find((p) => p.featured) : null;

  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  return (
    <section id="proyek" className="section">
      <div className="container">
        <div className="projects-toolbar reveal">
          <div className="section-header">
            <span className="section-kicker">03 // Project Showcase</span>
            <h2 className="section-title">Karya terpilih yang telah saya bangun.</h2>
            <p className="section-subtitle">
              Setiap proyek di bawah adalah aplikasi dan sistem nyata yang saya kembangkan untuk produktivitas belajar, administrasi sekolah, dan kebutuhan web UMKM.
            </p>
          </div>

          <div className="filter-group" role="group" aria-label="Filter kategori proyek">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  className={`filter-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="reveal">
          <div className="projects-stack" key={activeCategory}>
          {featuredProject && (
            <article className="project-card is-featured card-enter">
              <div className="project-visual-wrap">
                <ProjectMockup type={featuredProject.previewType} />
              </div>

              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-category">UNGGULAN // {featuredProject.category}</span>
                  <span className="project-year">{featuredProject.year}</span>
                </div>
                <h3 className="project-title">{featuredProject.title}</h3>
                <p className="project-subtitle">{featuredProject.subtitle}</p>
                <p className="project-desc">{featuredProject.summary}</p>

                <div className="skill-tags">
                  {featuredProject.stack.map((tech) => (
                    <span key={tech} className="tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onSelectProject(featuredProject)}
                  >
                    <Eye size={16} aria-hidden="true" />
                    Lihat Detail Arsitektur
                  </button>
                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <GithubIcon size={16} />
                    Profil GitHub
                  </a>
                </div>
              </div>
            </article>
          )}

          <div className="projects-grid">
            {gridProjects.map((project) => (
              <article key={project.id} className="project-card card-enter">
                <div className="project-visual-wrap">
                  <ProjectMockup type={project.previewType} />
                </div>

                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-category">{project.category}</span>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-desc">{project.summary}</p>

                  <div className="skill-tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => onSelectProject(project)}
                    >
                      <Eye size={16} aria-hidden="true" />
                      Detail Proyek
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      <GithubIcon size={16} />
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
