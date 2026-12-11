import { useEffect, useState } from 'react';
import { transportApi } from '../../services/apiClient';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';

export default function TransportPage() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  const canManageTransport = Boolean(
    user && (user.role === 'ADMIN' || user.role === 'STAFF_TRANSPORT' || user.role === 'STAFF_POLICE')
  );

  const [tab, setTab] = useState('parking');

  // Parking state
  const [parkCity, setParkCity] = useState('ALL');
  const [vehicleType, setVehicleType] = useState('ALL');
  const [openOnly, setOpenOnly] = useState(false);
  const [parkingZones, setParkingZones] = useState([]);
  const [parkingEdits, setParkingEdits] = useState({});

  // Shuttle state
  const [shuttleCity, setShuttleCity] = useState('ALL');
  const [activeOnly, setActiveOnly] = useState(false);
  const [shuttles, setShuttles] = useState([]);
  const [shuttleEdits, setShuttleEdits] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    if (tab === 'parking') {
      transportApi
        .getParking({ city: parkCity, vehicleType, openOnly })
        .then((data) => {
          if (!active) return;
          setParkingZones(data);
          const map = {};
          data.forEach((p) => {
            map[p.code] = { availableSlots: p.availableSlots, open: p.open };
          });
          setParkingEdits(map);
          setError('');
        })
        .catch((err) => {
          if (active) setError(err.message);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    } else if (tab === 'shuttles') {
      transportApi
        .getShuttles({ city: shuttleCity, activeOnly })
        .then((data) => {
          if (!active) return;
          setShuttles(data);
          const map = {};
          data.forEach((s) => {
            map[s.code] = { frequencyMins: s.frequencyMins, active: s.active };
          });
          setShuttleEdits(map);
          setError('');
        })
        .catch((err) => {
          if (active) setError(err.message);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }
    return () => {
      active = false;
    };
  }, [tab, parkCity, vehicleType, openOnly, shuttleCity, activeOnly]);

  const handleParkingSave = async (code) => {
    const edit = parkingEdits[code];
    if (!edit) return;
    setError('');
    try {
      const updated = await transportApi.updateParkingStatus(code, {
        availableSlots: Number(edit.availableSlots),
        open: Boolean(edit.open)
      });
      setParkingZones((prev) => prev.map((p) => (p.code === code ? updated : p)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleShuttleSave = async (code) => {
    const edit = shuttleEdits[code];
    if (!edit) return;
    setError('');
    try {
      const updated = await transportApi.updateShuttleStatus(code, {
        frequencyMins: Number(edit.frequencyMins),
        active: Boolean(edit.active)
      });
      setShuttles((prev) => prev.map((s) => (s.code === code ? updated : s)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.transportTitle}</h1>
          <p>{t.transportDesc}</p>
        </div>

        <div className="tabs">
          <button
            type="button"
            className={`tab-btn${tab === 'parking' ? ' active' : ''}`}
            onClick={() => setTab('parking')}
          >
            {t.tabParking}
          </button>
          <button
            type="button"
            className={`tab-btn${tab === 'shuttles' ? ' active' : ''}`}
            onClick={() => setTab('shuttles')}
          >
            {t.tabShuttles}
          </button>
        </div>

        {error && <div className="alert-error" style={{ marginBottom: 16 }}>{error}</div>}

        {tab === 'parking' && (
          <>
            <div className="filter-bar">
              <div className="filter-group">
                <label htmlFor="park-city">{t.filterCity}</label>
                <select id="park-city" value={parkCity} onChange={(e) => setParkCity(e.target.value)}>
                  <option value="ALL">{t.all}</option>
                  <option value="NASHIK">{t.nashik}</option>
                  <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
                </select>
              </div>
              <div className="filter-group">
                <label htmlFor="park-vtype">{t.vehicleTypeLabel}</label>
                <select id="park-vtype" value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
                  <option value="ALL">{t.all}</option>
                  <option value="MIXED">Mixed Vehicles</option>
                  <option value="CAR_SUV">Car / SUV</option>
                  <option value="BUS_COACH">Bus / Coach</option>
                  <option value="TWO_WHEELER">Two-Wheeler</option>
                </select>
              </div>
              <label className="checkbox-label">
                <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
                {t.openOnly}
              </label>
            </div>

            {loading && <div className="state-box">{t.loading}</div>}
            {!loading && parkingZones.length === 0 && <div className="state-box">{t.noResults}</div>}

            {!loading && parkingZones.length > 0 && (
              <div className="cards-grid">
                {parkingZones.map((p) => (
                  <article key={p.code} className="card">
                    <div className="card__top">
                      <span className="badge badge-city">
                        {p.city === 'NASHIK' ? t.nashik : t.trimbakeshwar}
                      </span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <span className="badge badge-moderate">{p.vehicleType}</span>
                        <span className={`badge ${p.open ? 'badge-open' : 'badge-closed'}`}>
                          {p.open ? t.open : t.closed}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="card__title">{pickLocalized(p.name, lang)}</h3>
                      <div className="card__meta">{p.sectorName}</div>
                    </div>

                    <div className="card__meta">
                      <strong>{t.highwayLabel}:</strong> {p.approachHighway}
                    </div>

                    <div className="amenities-row">
                      <span className="amenity-chip">
                        {t.slotsAvailable}: <strong>{p.availableSlots.toLocaleString()}</strong> / {p.totalSlots.toLocaleString()}
                      </span>
                      {p.shuttleAvailable && <span className="amenity-chip">{t.shuttleConnected}</span>}
                    </div>

                    {canManageTransport && parkingEdits[p.code] && (
                      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 10, display: 'grid', gap: 8 }}>
                        <div className="form-field">
                          <label>{t.slotsAvailable}</label>
                          <input
                            type="number"
                            min={0}
                            max={p.totalSlots}
                            value={parkingEdits[p.code].availableSlots}
                            onChange={(e) =>
                              setParkingEdits((prev) => ({
                                ...prev,
                                [p.code]: { ...prev[p.code], availableSlots: e.target.value }
                              }))
                            }
                          />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <label style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: '0.85rem' }}>
                            <input
                              type="checkbox"
                              checked={parkingEdits[p.code].open}
                              onChange={(e) =>
                                setParkingEdits((prev) => ({
                                  ...prev,
                                  [p.code]: { ...prev[p.code], open: e.target.checked }
                                }))
                              }
                            />
                            {t.open}
                          </label>
                          <button
                            type="button"
                            className="btn btn-saffron"
                            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                            onClick={() => handleParkingSave(p.code)}
                          >
                            {t.updateParkingBtn}
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'shuttles' && (
          <>
            <div className="filter-bar">
              <div className="filter-group">
                <label htmlFor="shuttle-city">{t.filterCity}</label>
                <select id="shuttle-city" value={shuttleCity} onChange={(e) => setShuttleCity(e.target.value)}>
                  <option value="ALL">{t.all}</option>
                  <option value="NASHIK">{t.nashik}</option>
                  <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
                  <option value="INTERCITY">Intercity (Nashik ↔ Trimbak)</option>
                </select>
              </div>
              <label className="checkbox-label">
                <input type="checkbox" checked={activeOnly} onChange={(e) => setActiveOnly(e.target.checked)} />
                {t.activeOnly}
              </label>
            </div>

            {loading && <div className="state-box">{t.loading}</div>}
            {!loading && shuttles.length === 0 && <div className="state-box">{t.noResults}</div>}

            {!loading && shuttles.length > 0 && (
              <div className="cards-grid">
                {shuttles.map((s) => (
                  <article key={s.code} className="card">
                    <div className="card__top">
                      <span className="badge badge-city">{s.city}</span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <span className={`badge ${s.free ? 'badge-open' : 'badge-moderate'}`}>
                          {s.free ? t.freeService : `₹${s.fareInr}`}
                        </span>
                        <span className={`badge ${s.active ? 'badge-open' : 'badge-closed'}`}>
                          {s.active ? 'ACTIVE' : 'PAUSED'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="card__title">{pickLocalized(s.routeName, lang)}</h3>
                      <div className="card__meta">
                        {s.originHub} → {s.destinationGhat}
                      </div>
                    </div>

                    <div className="amenities-row">
                      <span className="amenity-chip">
                        {t.frequencyLabel}: <strong>{s.frequencyMins} {t.everyMins}</strong>
                      </span>
                      <span className="amenity-chip">{s.operatingHours}</span>
                    </div>

                    {canManageTransport && shuttleEdits[s.code] && (
                      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 10, display: 'grid', gap: 8 }}>
                        <div className="form-field">
                          <label>{t.frequencyLabel} ({t.everyMins})</label>
                          <input
                            type="number"
                            min={1}
                            value={shuttleEdits[s.code].frequencyMins}
                            onChange={(e) =>
                              setShuttleEdits((prev) => ({
                                ...prev,
                                [s.code]: { ...prev[s.code], frequencyMins: e.target.value }
                              }))
                            }
                          />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <label style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: '0.85rem' }}>
                            <input
                              type="checkbox"
                              checked={shuttleEdits[s.code].active}
                              onChange={(e) =>
                                setShuttleEdits((prev) => ({
                                  ...prev,
                                  [s.code]: { ...prev[s.code], active: e.target.checked }
                                }))
                              }
                            />
                            Active
                          </label>
                          <button
                            type="button"
                            className="btn btn-saffron"
                            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                            onClick={() => handleShuttleSave(s.code)}
                          >
                            {t.updateShuttleBtn}
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
