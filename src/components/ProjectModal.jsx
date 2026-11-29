import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="project-category">
              {project.category} · {project.year}
            </span>
            <h2 id="project-modal-title" className="project-title modal-title">
              {project.title}
            </h2>
            <p className="project-subtitle modal-subtitle">{project.subtitle}</p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Tutup detail proyek"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="project-desc">{project.summary}</p>

        <ul className="modal-notes">
          {project.architectureNotes.map((note, idx) => (
            <li key={idx} className="modal-note-item">
              <span className="modal-note-bullet" aria-hidden="true" />
              <span>{note}</span>
            </li>
          ))}
        </ul>

        <div className="skill-tags modal-stack">
          {project.stack.map((tech) => (
            <span key={tech} className="tag-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <GithubIcon size={16} />
            Lihat GitHub @Rafly2005
          </a>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
