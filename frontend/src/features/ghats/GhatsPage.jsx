import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { publicApi } from '../../services/apiClient';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';

const VALID_CITIES = new Set(['ALL', 'NASHIK', 'TRIMBAKESHWAR']);

export default function GhatsPage() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialCityParam = (searchParams.get('city') || 'ALL').toUpperCase();
  const [city, setCity] = useState(VALID_CITIES.has(initialCityParam) ? initialCityParam : 'ALL');
  const [crowdLevel, setCrowdLevel] = useState('ALL');
  const [openOnly, setOpenOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [ghats, setGhats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadGhats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await publicApi.getGhats({ city, crowdLevel, openOnly });
      setGhats(data);
    } catch {
      setError(t.errorLoad);
    } finally {
      setLoading(false);
    }
  }, [city, crowdLevel, openOnly, t.errorLoad]);

  useEffect(() => {
    let active = true;
    publicApi
      .getGhats({ city, crowdLevel, openOnly })
      .then((data) => {
        if (!active) return;
        setGhats(data);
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
  }, [city, crowdLevel, openOnly, t.errorLoad]);

  const filteredGhats = ghats.filter((g) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      pickLocalized(g.name, lang).toLowerCase().includes(q) ||
      g.name.en.toLowerCase().includes(q) ||
      g.zoneName.toLowerCase().includes(q)
    );
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.ghatsTitle}</h1>
          <p>{t.ghatsDesc}</p>
        </div>

        <div className="filter-bar">
          <div className="filter-group">
            <label htmlFor="ghat-city">{t.filterCity}</label>
            <select id="ghat-city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="NASHIK">{t.nashik}</option>
              <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="ghat-crowd">{t.filterCrowd}</label>
            <select id="ghat-crowd" value={crowdLevel} onChange={(e) => setCrowdLevel(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="LOW">{t.crowdLabels.LOW}</option>
              <option value="MODERATE">{t.crowdLabels.MODERATE}</option>
              <option value="HIGH">{t.crowdLabels.HIGH}</option>
              <option value="CRITICAL">{t.crowdLabels.CRITICAL}</option>
            </select>
          </div>

          <div className="filter-group" style={{ flex: 1 }}>
            <label htmlFor="ghat-search">{t.filterSearch}</label>
            <input
              id="ghat-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
            />
          </div>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={openOnly}
              onChange={(e) => setOpenOnly(e.target.checked)}
            />
            {t.openOnly}
          </label>
        </div>

        {loading && <div className="state-box">{t.loading}</div>}
        {!loading && error && (
          <div className="state-box">
            <p>{error}</p>
            <button type="button" className="btn btn-saffron" onClick={loadGhats}>
              {t.retry}
            </button>
          </div>
        )}
        {!loading && !error && filteredGhats.length === 0 && (
          <div className="state-box">{t.noResults}</div>
        )}

        {!loading && !error && filteredGhats.length > 0 && (
          <div className="cards-grid">
            {filteredGhats.map((ghat) => (
              <article key={ghat.id} className="card">
                <div className="card__top">
                  <span className="badge badge-city">
                    {ghat.city === 'NASHIK' ? t.nashik : t.trimbakeshwar}
                  </span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <span className={`badge badge-${ghat.crowdLevel.toLowerCase()}`}>
                      {t.crowdLabels[ghat.crowdLevel] || ghat.crowdLevel}
                    </span>
                    <span className={`badge ${ghat.open ? 'badge-open' : 'badge-closed'}`}>
                      {ghat.open ? t.open : t.closed}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="card__title">{pickLocalized(ghat.name, lang)}</h3>
                  <div className="card__meta">
                    {t.zone}: {ghat.zoneName} • {t.capacity}: {ghat.capacity.toLocaleString()}
                  </div>
                </div>

                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  {pickLocalized(ghat.description, lang)}
                </p>

                <div className="amenities-row">
                  {ghat.amenities.changingRooms && <span className="amenity-chip">{t.changingRooms}</span>}
                  {ghat.amenities.drinkingWater && <span className="amenity-chip">{t.drinkingWater}</span>}
                  {ghat.amenities.medicalPost && <span className="amenity-chip">{t.medicalPost}</span>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
