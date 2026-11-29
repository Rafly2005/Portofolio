export default function ProjectMockup({ type }) {
  if (type === 'studyflow-react') {
    return (
      <div className="mockup-frame" aria-hidden="true">
        <div className="mockup-chrome">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-url">studyflow.app / dasbor</span>
        </div>
        <div className="mockup-canvas">
          <div className="mockup-studyflow-layout">
            <div className="mockup-sidebar">
              <div className="mockup-nav-pill is-on" />
              <div className="mockup-nav-pill" />
              <div className="mockup-nav-pill" />
              <div className="mockup-nav-pill" />
            </div>
            <div className="mockup-main-col">
              <div className="mockup-banner">
                <div className="mockup-banner-title">StudyFlow — Ruang Belajar</div>
                <div className="mockup-banner-sub">Dasbor · Fokus · Perencanaan · Progres</div>
              </div>
              <div className="mockup-stat-row">
                <div className="mockup-stat-box">
                  <span className="mockup-stat-num">4</span>
                  <span className="mockup-stat-lbl">Halaman</span>
                </div>
                <div className="mockup-stat-box">
                  <span className="mockup-stat-num">React 19</span>
                  <span className="mockup-stat-lbl">Modular</span>
                </div>
                <div className="mockup-stat-box">
                  <span className="mockup-stat-num">Local</span>
                  <span className="mockup-stat-lbl">Storage</span>
                </div>
              </div>
              <div className="mockup-rows">
                <div className="mockup-row">
                  <span>Mode Fokus · 25:00 Sesi Belajar</span>
                  <span className="mockup-badge is-green">Siap</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'studyflow-php') {
    return (
      <div className="mockup-frame" aria-hidden="true">
        <div className="mockup-chrome">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-url">localhost / dashboard.php</span>
        </div>
        <div className="mockup-canvas">
          <div className="mockup-stat-row">
            <div className="mockup-stat-box">
              <span className="mockup-stat-num">MVC</span>
              <span className="mockup-stat-lbl">PHP Native</span>
            </div>
            <div className="mockup-stat-box">
              <span className="mockup-stat-num">MySQLi</span>
              <span className="mockup-stat-lbl">Database</span>
            </div>
            <div className="mockup-stat-box">
              <span className="mockup-stat-num">PDF</span>
              <span className="mockup-stat-lbl">Export</span>
            </div>
          </div>
          <div className="mockup-rows">
            <div className="mockup-row">
              <span>auth.php · Session Auth</span>
              <span className="mockup-badge is-green">Terlindungi</span>
            </div>
            <div className="mockup-row">
              <span>api.php · Filter &amp; Search Tugas</span>
              <span className="mockup-badge">Realtime</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'epiket') {
    return (
      <div className="mockup-frame" aria-hidden="true">
        <div className="mockup-chrome">
          <div className="mockup-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mockup-url">epiket-sdn-klampis-ngasem-1</span>
        </div>
        <div className="mockup-canvas">
          <div className="mockup-banner">
            <div className="mockup-banner-title">e-Piket SDN Klampis Ngasem 1</div>
            <div className="mockup-banner-sub">Surabaya · Sistem Monitoring Piket Sekolah</div>
          </div>
          <div className="mockup-rows">
            <div className="mockup-row">
              <span>Jadwal Petugas Piket Harian</span>
              <span className="mockup-badge is-green">Terjadwal</span>
            </div>
            <div className="mockup-row">
              <span>App-Shell Tailwind CSS &amp; JS</span>
              <span className="mockup-badge">Responsif</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup-frame" aria-hidden="true">
      <div className="mockup-chrome">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">katalog-umkm / storefront</span>
      </div>
      <div className="mockup-canvas">
        <div className="mockup-banner">
          <div className="mockup-banner-title">Kira Collectibles &amp; RotiKita</div>
          <div className="mockup-banner-sub">Katalog Produk &amp; Diagram Alur Draw.io</div>
        </div>
        <div className="mockup-store-grid">
          <div className="mockup-stat-box">
            <span className="mockup-stat-num">Kira</span>
            <span className="mockup-stat-lbl">Custom Merch UI</span>
          </div>
          <div className="mockup-stat-box">
            <span className="mockup-stat-num">RotiKita</span>
            <span className="mockup-stat-lbl">Bakery Landing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
