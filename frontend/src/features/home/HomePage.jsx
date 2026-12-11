import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { publicApi } from '../../services/apiClient';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';
import {
  AlertTriangleIcon,
  BedIcon,
  BellIcon,
  BusIcon,
  CalendarIcon,
  ChevronRightIcon,
  MapPinIcon,
  MountainIcon,
  PlusMedicalIcon,
  SearchIcon,
  UsersIcon,
  WavesIcon
} from '../../components/common/Icons';

const FIRST_SHAHI_SNAN = new Date('2027-08-02T04:00:00+05:30').getTime();

function computeCountdown() {
  const diff = Math.max(0, FIRST_SHAHI_SNAN - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, mins };
}

export default function HomePage() {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const [countdown, setCountdown] = useState(computeCountdown);
  const [summary, setSummary] = useState(null);
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchHomeData = useCallback(() => {
    return Promise.all([publicApi.getGhatSummary(), publicApi.getAdvisories('ALL')]);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [summaryData, advisoryData] = await fetchHomeData();
      setSummary(summaryData);
      setAdvisories(Array.isArray(advisoryData) ? advisoryData : []);
    } catch {
      setError(t.errorLoad);
    } finally {
      setLoading(false);
    }
  }, [fetchHomeData, t.errorLoad]);

  useEffect(() => {
    let active = true;
    fetchHomeData()
      .then(([summaryData, advisoryData]) => {
        if (!active) return;
        setSummary(summaryData);
        setAdvisories(Array.isArray(advisoryData) ? advisoryData : []);
        setError('');
      })
      .catch(() => {
        if (!active) return;
        setError(t.errorLoad);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const timer = setInterval(() => setCountdown(computeCountdown()), 60000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [fetchHomeData, t.errorLoad]);

  useEffect(() => {
    if (location.hash === '#services') {
      const el = document.getElementById('services');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  const serviceTiles = [
    { to: '/ghats', label: t.navGhatsFull, icon: <MapPinIcon size={20} /> },
    { to: '/schedule', label: t.navScheduleFull, icon: <CalendarIcon size={20} /> },
    { to: '/transport', label: t.navTransport, icon: <BusIcon size={20} /> },
    { to: '/stays', label: t.navStays, icon: <BedIcon size={20} /> },
    { to: '/lost-found', label: t.navLostFound, icon: <SearchIcon size={20} /> },
    { to: '/pass', label: t.navPass, icon: <UsersIcon size={20} /> }
  ];

  const ghatStatCards = [
    { label: t.statTotalGhats, value: summary?.totalGhats },
    { label: t.statOpenGhats, value: summary?.openGhats },
    { label: t.statNashik, value: summary?.nashikGhats },
    { label: t.statTrimbak, value: summary?.trimbakeshwarGhats }
  ];

  const showSkeleton = loading && !summary;

  return (
    <>
      {/* Shared Hero (Styled for mobile on <1024px and original desktop on >=1024px) */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__eyebrow">{t.heroEyebrow}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroDesc}</p>
            <div className="hero__actions">
              <Link to="/ghats" className="btn btn-primary hero-btn">
                {t.ctaGhats}
              </Link>
              <Link to="/schedule" className="btn btn-outline-light hero-btn">
                {t.ctaSchedule}
              </Link>
            </div>
          </div>

          <div className="countdown-card">
            <div className="countdown-card__label">{t.countdownLabel}</div>
            <div className="countdown-grid">
              <div className="countdown-box">
                <strong>{countdown.days}</strong>
                <span>{t.days}</span>
              </div>
              <div className="countdown-box">
                <strong>{countdown.hours}</strong>
                <span>{t.hours}</span>
              </div>
              <div className="countdown-box">
                <strong>{countdown.mins}</strong>
                <span>{t.mins}</span>
              </div>
            </div>
            <div className="card__meta desktop-only" style={{ color: '#fff3e4', marginTop: 12 }}>
              {t.nashik} &amp; {t.trimbakeshwar}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ORIGINAL DESKTOP HOME (>=1024px) ==================== */}
      <div className="desktop-only">
        <section className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-card__value">{summary ? summary.totalGhats : '—'}</div>
              <div className="stat-card__label">{t.statTotalGhats}</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">{summary ? summary.openGhats : '—'}</div>
              <div className="stat-card__label">{t.statOpenGhats}</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">{summary ? summary.nashikGhats : '—'}</div>
              <div className="stat-card__label">{t.statNashik}</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">{summary ? summary.trimbakeshwarGhats : '—'}</div>
              <div className="stat-card__label">{t.statTrimbak}</div>
            </div>
            <div className="stat-card">
              <div className="stat-card__value">{summary ? summary.highCrowdGhats : '—'}</div>
              <div className="stat-card__label">{t.statHighCrowd}</div>
            </div>
          </div>
        </section>

        <section className="page-section">
          <div className="container">
            <div className="section-header">
              <h2>{t.advisoriesTitle}</h2>
              <p>{t.advisoriesDesc}</p>
            </div>

            {loading && <div className="state-box">{t.loading}</div>}
            {!loading && error && (
              <div className="state-box">
                <p>{error}</p>
                <button type="button" className="btn btn-saffron" onClick={loadData}>
                  {t.retry}
                </button>
              </div>
            )}
            {!loading && !error && advisories.length === 0 && (
              <div className="state-box">
                <p>{t.advisoriesEmptyTitle}</p>
                <button type="button" className="btn btn-saffron" onClick={loadData}>
                  {t.refreshBtn}
                </button>
              </div>
            )}
            {!loading && !error && advisories.length > 0 && (
              <div className="advisory-list">
                {advisories.map((adv) => (
                  <article key={adv.id} className={`advisory-item ${adv.severity.toLowerCase()}`}>
                    <div className="card__top">
                      <strong>{pickLocalized(adv.title, lang)}</strong>
                      <span className="badge badge-city">
                        {adv.city} • {adv.category}
                      </span>
                    </div>
                    <p className="advisory-item__body">{pickLocalized(adv.message, lang)}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="page-section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-header">
              <h2>{t.citiesTitle}</h2>
            </div>
            <div className="cards-grid">
              <div className="card">
                <span className="badge badge-city" style={{ alignSelf: 'flex-start' }}>{t.nashik}</span>
                <h3 className="card__title">{t.nashikCardTitle}</h3>
                <p className="card__meta">{t.nashikCardDesc}</p>
              </div>
              <div className="card">
                <span className="badge badge-shahi" style={{ alignSelf: 'flex-start' }}>{t.trimbakeshwar}</span>
                <h3 className="card__title">{t.trimbakCardTitle}</h3>
                <p className="card__meta">{t.trimbakCardDesc}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== MOBILE REDESIGN HOME (<1024px) ==================== */}
      <div className="container home-sections mobile-only">
        <section className="home-block" aria-label={t.navEmergency}>
          <Link to="/emergency" className="sos-banner">
            <span className="sos-banner__icon" aria-hidden="true">
              <PlusMedicalIcon size={22} />
            </span>
            <span className="sos-banner__text">
              <strong>{t.navEmergency}</strong>
              <span>{t.sosBannerSubtitle}</span>
            </span>
            <span className="sos-banner__arrow" aria-hidden="true">
              <ChevronRightIcon size={20} />
            </span>
          </Link>
        </section>

        <section id="services" className="home-block services-section" aria-labelledby="services-heading">
          <div className="section-header">
            <h2 id="services-heading">{t.servicesTitle}</h2>
            <p>{t.servicesDesc}</p>
          </div>

          <div className="services-grid">
            {serviceTiles.map((tile) => (
              <Link key={tile.to} to={tile.to} className="service-tile">
                <span className="service-tile__icon" aria-hidden="true">
                  {tile.icon}
                </span>
                <span className="service-tile__label">{tile.label}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-block" aria-labelledby="ghats-now-heading">
          <div className="section-header">
            <h2 id="ghats-now-heading">{t.ghatsNowTitle}</h2>
            <p>{t.ghatsNowDesc}</p>
          </div>

          <div className="ghats-stat-grid">
            {ghatStatCards.map((item) => (
              <div key={item.label} className="ghat-stat-card">
                {showSkeleton ? (
                  <span className="skeleton-pill" aria-hidden="true" />
                ) : (
                  <strong className="ghat-stat-card__value">
                    {item.value !== undefined && item.value !== null ? item.value : '—'}
                  </strong>
                )}
                <span className="ghat-stat-card__label">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="crowd-alert-card">
            <div className="crowd-alert-card__left">
              <AlertTriangleIcon size={20} />
              <span>{t.statHighCrowd}</span>
            </div>
            {showSkeleton ? (
              <span className="skeleton-pill skeleton-pill--amber" aria-hidden="true" />
            ) : (
              <strong className="crowd-alert-card__value">
                {summary?.highCrowdGhats !== undefined && summary?.highCrowdGhats !== null
                  ? summary.highCrowdGhats
                  : '—'}
              </strong>
            )}
          </div>
        </section>

        <section className="home-block" aria-labelledby="advisories-heading-mobile">
          <div className="section-header">
            <h2 id="advisories-heading-mobile">{t.advisoriesTitle}</h2>
            <p>{t.advisoriesDesc}</p>
          </div>

          {loading && (
            <div className="advisory-skeleton-list" aria-busy="true" aria-label={t.loading}>
              <div className="advisory-skeleton-card">
                <span className="skeleton-line skeleton-line--title" />
                <span className="skeleton-line skeleton-line--body" />
                <span className="skeleton-line skeleton-line--short" />
              </div>
              <div className="advisory-skeleton-card">
                <span className="skeleton-line skeleton-line--title" />
                <span className="skeleton-line skeleton-line--body" />
              </div>
            </div>
          )}

          {!loading && error && (
            <div className="advisory-empty-card" role="alert">
              <span className="advisory-empty-card__icon" aria-hidden="true">
                <AlertTriangleIcon size={24} />
              </span>
              <p className="advisory-empty-card__desc">{error}</p>
              <button type="button" className="btn-refresh" onClick={loadData}>
                {t.refreshBtn}
              </button>
            </div>
          )}

          {!loading && !error && advisories.length === 0 && (
            <div className="advisory-empty-card">
              <span className="advisory-empty-card__icon" aria-hidden="true">
                <BellIcon size={24} />
              </span>
              <strong className="advisory-empty-card__title">{t.advisoriesEmptyTitle}</strong>
              <p className="advisory-empty-card__desc">{t.advisoriesEmptyDesc}</p>
              <button type="button" className="btn-refresh" onClick={loadData}>
                {t.refreshBtn}
              </button>
            </div>
          )}

          {!loading && !error && advisories.length > 0 && (
            <div className="advisory-list">
              {advisories.map((adv) => (
                <article key={adv.id} className={`advisory-item ${adv.severity.toLowerCase()}`}>
                  <div className="card__top">
                    <strong>{pickLocalized(adv.title, lang)}</strong>
                    <span className="badge badge-city">
                      {adv.city} • {adv.category}
                    </span>
                  </div>
                  <p className="advisory-item__body">{pickLocalized(adv.message, lang)}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="home-block" aria-labelledby="kshetras-heading-mobile">
          <div className="section-header">
            <h2 id="kshetras-heading-mobile">{t.citiesTitle}</h2>
            <p>{t.citiesDesc}</p>
          </div>

          <div className="kshetra-grid">
            <Link to="/ghats?city=NASHIK" className="kshetra-card">
              <div className="kshetra-card__banner kshetra-card__banner--nashik" aria-hidden="true">
                <WavesIcon size={32} />
              </div>
              <div className="kshetra-card__body">
                <span className="badge badge-city kshetra-chip">{t.nashik}</span>
                <h3>{t.nashikCardTitle}</h3>
                <p>{t.nashikCardDesc}</p>
              </div>
            </Link>

            <Link to="/ghats?city=TRIMBAKESHWAR" className="kshetra-card">
              <div className="kshetra-card__banner kshetra-card__banner--trimbak" aria-hidden="true">
                <MountainIcon size={32} />
              </div>
              <div className="kshetra-card__body">
                <span className="badge badge-shahi kshetra-chip">{t.trimbakeshwar}</span>
                <h3>{t.trimbakCardTitle}</h3>
                <p>{t.trimbakCardDesc}</p>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
