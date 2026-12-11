import { useLanguage } from '../../hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      {/* Mobile Footer (<1024px) */}
      <div className="container footer-stack mobile-only">
        <div className="footer-about">
          <h3>{t.brandTitle}</h3>
          <p>{t.footerAbout}</p>
        </div>

        <div className="footer-helplines">
          <p className="footer-helplines__heading">{t.emergencyHelpline}</p>
          <div className="footer-helpline-list">
            <a href="tel:1927" className="footer-helpline-row">
              <span>{t.controlRoom}</span>
              <strong>1927</strong>
            </a>
            <a href="tel:112" className="footer-helpline-row">
              <span>{t.police}</span>
              <strong>112</strong>
            </a>
            <a href="tel:108" className="footer-helpline-row">
              <span>{t.medical}</span>
              <strong>108</strong>
            </a>
          </div>
        </div>

        <p className="footer-legal">© 2027 {t.brandTitle} • English · मराठी · हिन्दी</p>
      </div>

      {/* Original Desktop Footer (>=1024px) */}
      <div className="container footer-grid desktop-only">
        <div>
          <h4>{t.brandTitle}</h4>
          <p>{t.footerAbout}</p>
        </div>
        <div>
          <h4>{t.emergencyHelpline}</h4>
          <p>{t.controlRoom}: 1927</p>
          <p>{t.police}: 112 • {t.medical}: 108</p>
        </div>
        <div>
          <h4>{t.roadmapTitle}</h4>
          <p>{t.roadmapDesc}</p>
        </div>
      </div>
    </footer>
  );
}
