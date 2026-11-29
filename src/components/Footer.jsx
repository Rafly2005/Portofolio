import { ArrowUp } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-meta">
          © {new Date().getFullYear()} {PROFILE.brand} — {PROFILE.name}. Surabaya, Indonesia.
        </p>

        <div className="footer-links">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="footer-link"
            >
              {link.label}
            </a>
          ))}
          <a href="#top" className="footer-link footer-top-link" aria-label="Kembali ke atas halaman">
            <ArrowUp size={15} aria-hidden="true" />
            <span>Ke Atas</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
