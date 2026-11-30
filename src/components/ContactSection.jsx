import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { GithubIcon } from './Icons';

function ChannelIcon({ id }) {
  if (id === 'github') return <GithubIcon size={19} />;
  if (id === 'whatsapp') return <MessageCircle size={19} aria-hidden="true" />;
  return <Mail size={19} aria-hidden="true" />;
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="kontak" className="section">
      <div className="container">
        <div className="contact-panel reveal">
          <div className="contact-copy-box">
            <span className="section-kicker">05 // Kontak &amp; Kolaborasi</span>
            <h2 className="section-title">Mari berdiskusi tentang proyek web berikutnya.</h2>
            <p className="section-subtitle">
              Saya terbuka untuk kesempatan magang dan berkolaborasi dalampengembangan aplikasi kampus, maupun pembuatan antarmuka web yang rapi dan terstruktur.
            </p>

            <div className="contact-email-box">
              <span className="contact-email-text">{PROFILE.email}</span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? 'Tersalin' : 'Salin Email'}
              </button>
            </div>
          </div>

          <div className="contact-channels" aria-label="Saluran komunikasi terverifikasi">
            {SOCIAL_LINKS.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                className="channel-card"
              >
                <span className="channel-left">
                  <span className="channel-icon">
                    <ChannelIcon id={channel.id} />
                  </span>
                  <span>
                    <span className="channel-label">{channel.label}</span>
                    <span className="channel-handle">
                      {channel.handle} · {channel.description}
                    </span>
                  </span>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
