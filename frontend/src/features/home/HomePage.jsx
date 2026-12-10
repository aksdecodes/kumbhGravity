import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../../services/apiClient';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';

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
  const [countdown, setCountdown] = useState(computeCountdown);
  const [summary, setSummary] = useState(null);
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [summaryData, advisoryData] = await Promise.all([
        publicApi.getGhatSummary(),
        publicApi.getAdvisories('ALL')
      ]);
      setSummary(summaryData);
      setAdvisories(advisoryData);
    } catch {
      setError(t.errorLoad);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const timer = setInterval(() => setCountdown(computeCountdown()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="hero__eyebrow">{t.heroEyebrow}</span>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroDesc}</p>
            <div className="hero__actions">
              <Link to="/ghats" className="btn btn-primary">{t.ctaGhats}</Link>
              <Link to="/schedule" className="btn btn-outline-light">{t.ctaSchedule}</Link>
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
            <div className="card__meta" style={{ color: '#fff3e4' }}>
              {t.nashik} &amp; {t.trimbakeshwar}
            </div>
          </div>
        </div>
      </section>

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

          {!loading && !error && (
            <div className="advisory-list">
              {advisories.map((adv) => (
                <article key={adv.id} className={`advisory-item ${adv.severity.toLowerCase()}`}>
                  <div className="card__top">
                    <strong>{pickLocalized(adv.title, lang)}</strong>
                    <span className="badge badge-city">{adv.city} • {adv.category}</span>
                  </div>
                  <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>
                    {pickLocalized(adv.message, lang)}
                  </p>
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
    </>
  );
}
