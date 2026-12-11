import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import {
  CheckIcon,
  ChevronDownIcon,
  GlobeIcon,
  LogOutIcon,
  ShieldIcon,
  UserIcon,
  UsersIcon
} from './Icons';

const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'mr', short: 'MR', label: 'मराठी' },
  { code: 'hi', short: 'HI', label: 'हिन्दी' }
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { user, logout, isStaffOrAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [langOpen, setLangOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const langMenuRef = useRef(null);
  const accountMenuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false);
      }
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setLangOpen(false);
        setAccountOpen(false);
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
  const accountLabel = user ? user.fullName.split(' ')[0] : t.navLoginShort;

  return (
    <>
      <div className="emergency-bar">
        {/* Mobile Helpline Strip (<1024px) */}
        <div className="container emergency-bar__inner mobile-only">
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

        {/* Original Desktop Helpline Strip (>=1024px) */}
        <div className="container emergency-bar__desktop desktop-only">
          <span>{t.emergencyHelpline}:</span>
          <div className="emergency-bar__phones">
            <a href="tel:1927">{t.controlRoom}: 1927</a>
            <a href="tel:112">{t.police}: 112</a>
            <a href="tel:108">{t.medical}: 108</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container navbar-single">
          <Link to="/" className="brand" aria-label={t.brandTitle}>
            <div className="brand__emblem" aria-hidden="true">ॐ</div>
            <div className="brand__text">
              <span className="brand__title">{t.brandTitle}</span>
              <span className="brand__subtitle desktop-only">{t.brandSubtitle}</span>
            </div>
          </Link>

          {/* Desktop Navigation (>=1024px) */}
          <nav className="desktop-nav desktop-only" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navHome}
            </NavLink>
            <NavLink to="/ghats" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navGhatsFull}
            </NavLink>
            <NavLink to="/schedule" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navScheduleFull}
            </NavLink>
            <NavLink to="/transport" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navTransport}
            </NavLink>
            <NavLink to="/stays" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navStays}
            </NavLink>
            <NavLink to="/emergency" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navEmergency}
            </NavLink>
            <NavLink to="/lost-found" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navLostFound}
            </NavLink>
            <NavLink to="/pass" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navPass}
            </NavLink>
            {isStaffOrAdmin && (
              <>
                <NavLink to="/verify-pass" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                  {t.navVerify}
                </NavLink>
                <NavLink to="/admin" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                  {t.navAdmin}
                </NavLink>
              </>
            )}
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="services-pill mobile-only"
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
                onClick={() => {
                  setLangOpen((prev) => !prev);
                  setAccountOpen(false);
                }}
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

            {!user ? (
              <Link to="/auth" className="login-icon-link" aria-label={t.navLogin}>
                <UserIcon size={19} />
                <span>{t.navLoginShort}</span>
              </Link>
            ) : (
              <div className="account-dropdown" ref={accountMenuRef}>
                <button
                  type="button"
                  className="login-icon-link"
                  aria-haspopup="menu"
                  aria-expanded={accountOpen}
                  aria-label={`${t.navAccountShort}: ${user.fullName}`}
                  onClick={() => {
                    setAccountOpen((prev) => !prev);
                    setLangOpen(false);
                  }}
                >
                  <UserIcon size={19} />
                  <span>{accountLabel}</span>
                </button>

                {accountOpen && (
                  <div className="account-menu" role="menu">
                    <div className="account-menu__header">
                      <strong>{user.fullName}</strong>
                      <span className="badge badge-city">{user.role}</span>
                    </div>
                    <Link
                      to="/pass"
                      className="account-menu__item"
                      role="menuitem"
                      onClick={() => setAccountOpen(false)}
                    >
                      <UsersIcon size={16} />
                      <span>{t.navPass}</span>
                    </Link>
                    {isStaffOrAdmin && (
                      <>
                        <Link
                          to="/verify-pass"
                          className="account-menu__item"
                          role="menuitem"
                          onClick={() => setAccountOpen(false)}
                        >
                          <ShieldIcon size={16} />
                          <span>{t.navVerify}</span>
                        </Link>
                        <Link
                          to="/admin"
                          className="account-menu__item"
                          role="menuitem"
                          onClick={() => setAccountOpen(false)}
                        >
                          <ShieldIcon size={16} />
                          <span>{t.navAdmin}</span>
                        </Link>
                      </>
                    )}
                    <button
                      type="button"
                      className="account-menu__item account-menu__logout"
                      role="menuitem"
                      onClick={() => {
                        logout();
                        setAccountOpen(false);
                      }}
                    >
                      <LogOutIcon size={16} />
                      <span>{t.logout}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
