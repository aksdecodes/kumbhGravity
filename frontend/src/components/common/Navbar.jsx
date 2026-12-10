import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { user, logout, isStaffOrAdmin } = useAuth();

  return (
    <>
      <div className="emergency-bar">
        <div className="container emergency-bar__inner">
          <span>{t.emergencyHelpline}</span>
          <div className="emergency-bar__phones">
            <span>{t.controlRoom}: 1927</span>
            <span>{t.police}: 112</span>
            <span>{t.medical}: 108</span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container navbar">
          <NavLink to="/" className="brand">
            <div className="brand__emblem" aria-hidden="true">ॐ</div>
            <div>
              <span className="brand__title">{t.brandTitle}</span>
              <span className="brand__subtitle">{t.brandSubtitle}</span>
            </div>
          </NavLink>

          <nav className="nav-links" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navHome}
            </NavLink>
            <NavLink to="/ghats" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navGhats}
            </NavLink>
            <NavLink to="/schedule" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {t.navSchedule}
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

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {user ? (
              <div className="user-pill">
                <span>{user.fullName}</span>
                <span className="badge badge-city">{user.role}</span>
                <button
                  type="button"
                  onClick={logout}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--maroon)',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {t.logout}
                </button>
              </div>
            ) : (
              <NavLink to="/auth" className="btn btn-saffron" style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
                {t.navLogin}
              </NavLink>
            )}

            <div className="lang-switcher" role="group" aria-label="Language switcher">
              {[
                { code: 'en', label: 'EN' },
                { code: 'mr', label: 'मराठी' },
                { code: 'hi', label: 'हिन्दी' }
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`lang-btn${lang === item.code ? ' active' : ''}`}
                  onClick={() => setLang(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
