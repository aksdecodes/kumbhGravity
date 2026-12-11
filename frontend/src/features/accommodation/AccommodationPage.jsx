import { useCallback, useEffect, useState } from 'react';
import { accommodationApi } from '../../services/apiClient';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';

export default function AccommodationPage() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  const canManageStays = Boolean(
    user && (user.role === 'ADMIN' || user.role === 'STAFF_TRANSPORT' || user.role === 'STAFF_POLICE')
  );

  const [city, setCity] = useState('ALL');
  const [stayType, setStayType] = useState('ALL');
  const [openOnly, setOpenOnly] = useState(false);
  const [q, setQ] = useState('');
  const [stays, setStays] = useState([]);
  const [edits, setEdits] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const applyStaysData = (data) => {
    setStays(data);
    const map = {};
    data.forEach((s) => {
      map[s.code] = { availableSpots: s.availableSpots, open: s.open };
    });
    setEdits(map);
  };

  const loadStays = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await accommodationApi.getStays({ city, stayType, openOnly, q });
      applyStaysData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [city, stayType, openOnly, q]);

  useEffect(() => {
    let active = true;
    accommodationApi
      .getStays({ city, stayType, openOnly })
      .then((data) => {
        if (!active) return;
        applyStaysData(data);
        setError('');
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [city, stayType, openOnly]);

  const handleSave = async (code) => {
    const edit = edits[code];
    if (!edit) return;
    setError('');
    try {
      const updated = await accommodationApi.updateStayStatus(code, {
        availableSpots: Number(edit.availableSpots),
        open: Boolean(edit.open)
      });
      setStays((prev) => prev.map((s) => (s.code === code ? updated : s)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.staysTitle}</h1>
          <p>{t.staysDesc}</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadStays();
          }}
          className="filter-bar"
        >
          <div className="filter-group">
            <label htmlFor="stay-city">{t.filterCity}</label>
            <select id="stay-city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="NASHIK">{t.nashik}</option>
              <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="stay-type">{t.stayTypeLabel}</label>
            <select id="stay-type" value={stayType} onChange={(e) => setStayType(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="TENT_CITY">Tent City</option>
              <option value="BHAKTA_NIWAS">Bhakta Niwas</option>
              <option value="DHARAMSHALA">Dharamshala</option>
              <option value="GOVT_SHELTER">Govt Shelter</option>
            </select>
          </div>

          <div className="filter-group" style={{ flex: 1 }}>
            <label htmlFor="stay-search">{t.filterSearch}</label>
            <input
              id="stay-search"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tapovan, Panchavati, Trimbakeshwar..."
            />
          </div>

          <label className="checkbox-label">
            <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
            {t.openOnly}
          </label>

          <button type="submit" className="btn btn-secondary" style={{ marginTop: 16 }}>
            {t.lookupBtn}
          </button>
        </form>

        {error && <div className="alert-error" style={{ marginBottom: 16 }}>{error}</div>}
        {loading && <div className="state-box">{t.loading}</div>}
        {!loading && stays.length === 0 && <div className="state-box">{t.noResults}</div>}

        {!loading && stays.length > 0 && (
          <div className="cards-grid">
            {stays.map((s) => (
              <article key={s.code} className="card">
                <div className="card__top">
                  <span className="badge badge-city">
                    {s.city === 'NASHIK' ? t.nashik : t.trimbakeshwar}
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {s.verified && <span className="badge badge-verified">{t.verifiedBadge}</span>}
                    <span className={`badge ${s.open ? 'badge-open' : 'badge-closed'}`}>
                      {s.open ? t.open : t.closed}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="card__title">{pickLocalized(s.name, lang)}</h3>
                  <div className="card__meta">
                    {s.stayType} •{' '}
                    <strong>
                      {s.pricePerNightInr === 0 ? t.freeStay : `₹${s.pricePerNightInr} ${t.perNight}`}
                    </strong>
                  </div>
                </div>

                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {pickLocalized(s.address, lang)}
                </p>

                <div className="amenities-row">
                  <span className="amenity-chip">
                    {t.spotsAvailable}: <strong>{s.availableSpots}</strong> / {s.totalCapacity}
                  </span>
                  {s.hasLockers && <span className="amenity-chip">{t.lockersChip}</span>}
                  {s.hasMeals && <span className="amenity-chip">{t.mealsChip}</span>}
                  <span className="amenity-chip">Tel: {s.contactPhone}</span>
                </div>

                {canManageStays && edits[s.code] && (
                  <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 10, display: 'grid', gap: 8 }}>
                    <div className="form-field">
                      <label>{t.spotsAvailable}</label>
                      <input
                        type="number"
                        min={0}
                        max={s.totalCapacity}
                        value={edits[s.code].availableSpots}
                        onChange={(e) =>
                          setEdits((prev) => ({
                            ...prev,
                            [s.code]: { ...prev[s.code], availableSpots: e.target.value }
                          }))
                        }
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: '0.85rem' }}>
                        <input
                          type="checkbox"
                          checked={edits[s.code].open}
                          onChange={(e) =>
                            setEdits((prev) => ({
                              ...prev,
                              [s.code]: { ...prev[s.code], open: e.target.checked }
                            }))
                          }
                        />
                        {t.open}
                      </label>
                      <button
                        type="button"
                        className="btn btn-saffron"
                        style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                        onClick={() => handleSave(s.code)}
                      >
                        {t.updateStayBtn}
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
