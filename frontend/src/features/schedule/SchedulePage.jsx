import { useCallback, useEffect, useState } from 'react';
import { publicApi } from '../../services/apiClient';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';

export default function SchedulePage() {
  const { lang, t } = useLanguage();
  const [city, setCity] = useState('ALL');
  const [shahiOnly, setShahiOnly] = useState(false);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSchedules = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await publicApi.getSchedules({ city, shahiOnly });
      setSchedules(data);
    } catch {
      setError(t.errorLoad);
    } finally {
      setLoading(false);
    }
  }, [city, shahiOnly, t.errorLoad]);

  useEffect(() => {
    let active = true;
    publicApi
      .getSchedules({ city, shahiOnly })
      .then((data) => {
        if (!active) return;
        setSchedules(data);
        setError('');
      })
      .catch(() => {
        if (active) setError(t.errorLoad);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [city, shahiOnly, t.errorLoad]);

  const cityLabel = (value) => {
    if (value === 'NASHIK') return t.nashik;
    if (value === 'TRIMBAKESHWAR') return t.trimbakeshwar;
    return t.both;
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.scheduleTitle}</h1>
          <p>{t.scheduleDesc}</p>
        </div>

        <div className="filter-bar">
          <div className="filter-group">
            <label htmlFor="schedule-city">{t.filterCity}</label>
            <select id="schedule-city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="NASHIK">{t.nashik}</option>
              <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
            </select>
          </div>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={shahiOnly}
              onChange={(e) => setShahiOnly(e.target.checked)}
            />
            {t.shahiOnly}
          </label>
        </div>

        {loading && <div className="state-box">{t.loading}</div>}
        {!loading && error && (
          <div className="state-box">
            <p>{error}</p>
            <button type="button" className="btn btn-saffron" onClick={loadSchedules}>
              {t.retry}
            </button>
          </div>
        )}
        {!loading && !error && schedules.length === 0 && (
          <div className="state-box">{t.noResults}</div>
        )}

        {!loading && !error && schedules.length > 0 && (
          <div className="cards-grid">
            {schedules.map((item) => (
              <article key={item.id} className="card">
                <div className="card__top">
                  <span className="badge badge-city">{cityLabel(item.city)}</span>
                  <span className={`badge ${item.shahiSnan ? 'badge-shahi' : 'badge-moderate'}`}>
                    {item.shahiSnan ? t.shahiBadge : t.parvaniBadge}
                  </span>
                </div>

                <div>
                  <div className="card__meta" style={{ fontWeight: 700, color: 'var(--maroon)' }}>
                    {item.snanDate} • {pickLocalized(item.tithi, lang)}
                  </div>
                  <h3 className="card__title" style={{ marginTop: 4 }}>
                    {pickLocalized(item.title, lang)}
                  </h3>
                </div>

                <div className="card__meta">
                  <div>
                    <strong>{t.snanWindow}:</strong> {item.startTime} – {item.endTime} IST
                  </div>
                  <div>
                    <strong>{t.primaryGhat}:</strong> {item.primaryGhat}
                  </div>
                </div>

                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {pickLocalized(item.ritualNotes, lang)}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
