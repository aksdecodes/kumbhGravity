import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { CheckIcon, ChevronDownIcon, GlobeIcon, UserIcon } from './Icons';

const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'mr', short: 'MR', label: 'मराठी' },
  { code: 'hi', short: 'HI', label: 'हिन्दी' }
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { user, isStaffOrAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleServicesClick = () => {
    if (location.pathname === '/') {
      const target = document.getElementById('services');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/#services');
    }
  };

  const currentLangShort = LANGUAGES.find((item) => item.code === lang)?.short || 'EN';
  const accountRoute = user ? (isStaffOrAdmin ? '/admin' : '/pass') : '/auth';

  return (
    <>
      <div className="emergency-bar">
        <div className="container emergency-bar__inner">
          <span className="emergency-bar__label">{t.emergencyHelpline}</span>
          <div className="emergency-bar__grid">
            <a href="tel:1927" className="helpline-chip">
              <strong>1927</strong>
              <span>{t.controlRoom}</span>
            </a>
            <a href="tel:112" className="helpline-chip">
              <strong>112</strong>
              <span>{t.police}</span>
            </a>
            <a href="tel:108" className="helpline-chip">
              <strong>108</strong>
              <span>{t.medical}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container navbar-single">
          <Link to="/" className="brand" aria-label={t.brandTitle}>
            <div className="brand__emblem" aria-hidden="true">ॐ</div>
            <span className="brand__title">{t.brandTitle}</span>
          </Link>

          <div className="navbar-actions">
            <button
              type="button"
              className="services-pill"
              onClick={handleServicesClick}
            >
              {t.navServices}
            </button>

            <div className="lang-dropdown" ref={langMenuRef}>
              <button
                type="button"
                className="lang-trigger"
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label="Select language"
                onClick={() => setLangOpen((prev) => !prev)}
              >
                <GlobeIcon size={17} />
                <span>{currentLangShort}</span>
                <ChevronDownIcon size={14} />
              </button>

              {langOpen && (
                <ul className="lang-menu" role="listbox" aria-label="Language options">
                  {LANGUAGES.map((item) => {
                    const selected = lang === item.code;
                    return (
                      <li key={item.code} role="option" aria-selected={selected}>
                        <button
                          type="button"
                          className={`lang-option${selected ? ' selected' : ''}`}
                          onClick={() => {
                            setLang(item.code);
                            setLangOpen(false);
                          }}
                        >
                          <span>{item.label}</span>
                          {selected && <CheckIcon size={16} />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <Link
              to={accountRoute}
              className="login-icon-link"
              aria-label={user ? `${t.navAccountShort}: ${user.fullName}` : t.navLogin}
            >
              <UserIcon size={19} />
              <span>{user ? t.navAccountShort : t.navLoginShort}</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
