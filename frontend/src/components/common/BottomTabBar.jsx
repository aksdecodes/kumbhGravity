import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import {
  BedIcon,
  BusIcon,
  CalendarIcon,
  ChevronRightIcon,
  HomeIcon,
  LogOutIcon,
  MapPinIcon,
  MoreHorizontalIcon,
  SearchIcon,
  ShieldIcon,
  SosCircleIcon,
  UsersIcon,
  XIcon
} from './Icons';

export default function BottomTabBar() {
  const { t } = useLanguage();
  const { user, logout, isStaffOrAdmin } = useAuth();
  const location = useLocation();
  const [openedPath, setOpenedPath] = useState(null);
  const moreOpen = openedPath === location.pathname;

  useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenedPath(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [moreOpen]);

  const closeMenu = () => setOpenedPath(null);

  const moreRoutes = [
    { to: '/transport', label: t.navTransport, icon: <BusIcon size={20} /> },
    { to: '/stays', label: t.navStays, icon: <BedIcon size={20} /> },
    { to: '/lost-found', label: t.navLostFound, icon: <SearchIcon size={20} /> },
    { to: '/pass', label: t.navPass, icon: <UsersIcon size={20} /> }
  ];

  const isMoreActive = ['/transport', '/stays', '/lost-found', '/pass', '/verify-pass', '/admin'].includes(
    location.pathname
  );

  return (
    <>
      {moreOpen && (
        <div
          className="sheet-backdrop"
          onClick={closeMenu}
          role="presentation"
        >
          <div
            className="more-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={t.moreMenuTitle}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="more-sheet__header">
              <h2>{t.moreMenuTitle}</h2>
              <button
                type="button"
                className="sheet-close-btn"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <XIcon size={20} />
              </button>
            </div>

            <nav className="more-sheet__list" aria-label={t.moreMenuTitle}>
              {moreRoutes.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="more-sheet__item"
                  onClick={closeMenu}
                >
                  <span className="more-sheet__icon">{item.icon}</span>
                  <span className="more-sheet__label">{item.label}</span>
                  <ChevronRightIcon size={18} />
                </Link>
              ))}

              {isStaffOrAdmin && (
                <>
                  <Link
                    to="/verify-pass"
                    className="more-sheet__item"
                    onClick={closeMenu}
                  >
                    <span className="more-sheet__icon"><ShieldIcon size={20} /></span>
                    <span className="more-sheet__label">{t.navVerify}</span>
                    <ChevronRightIcon size={18} />
                  </Link>
                  <Link
                    to="/admin"
                    className="more-sheet__item"
                    onClick={closeMenu}
                  >
                    <span className="more-sheet__icon"><ShieldIcon size={20} /></span>
                    <span className="more-sheet__label">{t.navAdmin}</span>
                    <ChevronRightIcon size={18} />
                  </Link>
                </>
              )}
            </nav>

            {user && (
              <div className="more-sheet__user">
                <div>
                  <strong>{user.fullName}</strong>
                  <span className="badge badge-city" style={{ marginLeft: 8 }}>{user.role}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-danger"
                  style={{ minHeight: 44, padding: '8px 14px' }}
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                >
                  <LogOutIcon size={16} />
                  <span>{t.logout}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <nav className="bottom-tab-bar" aria-label="Primary mobile navigation">
        <NavLink to="/" end className={({ isActive }) => `bottom-tab${isActive ? ' active' : ''}`}>
          <HomeIcon size={20} />
          <span>{t.navHome}</span>
        </NavLink>

        <NavLink to="/ghats" className={({ isActive }) => `bottom-tab${isActive ? ' active' : ''}`}>
          <MapPinIcon size={20} />
          <span>{t.navGhats}</span>
        </NavLink>

        <NavLink to="/schedule" className={({ isActive }) => `bottom-tab${isActive ? ' active' : ''}`}>
          <CalendarIcon size={20} />
          <span>{t.navSchedule}</span>
        </NavLink>

        <NavLink to="/emergency" className={({ isActive }) => `bottom-tab sos${isActive ? ' active' : ''}`}>
          <SosCircleIcon size={20} />
          <span>{t.navSosShort}</span>
        </NavLink>

        <button
          type="button"
          className={`bottom-tab${moreOpen || isMoreActive ? ' active' : ''}`}
          aria-expanded={moreOpen}
          aria-haspopup="dialog"
          onClick={() =>
            setOpenedPath((prev) => (prev === location.pathname ? null : location.pathname))
          }
        >
          <MoreHorizontalIcon size={20} />
          <span>{t.navMore}</span>
        </button>
      </nav>
    </>
  );
}
