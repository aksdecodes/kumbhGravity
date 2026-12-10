import { useLanguage } from '../../hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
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
