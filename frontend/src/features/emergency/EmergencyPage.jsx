import { useEffect, useState } from 'react';
import { medicalApi, publicApi } from '../../services/apiClient';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';

function sosStatusBadge(status) {
  if (status === 'RESOLVED') return 'badge-open';
  if (status === 'DISPATCHED') return 'badge-verified';
  return 'badge-critical';
}

export default function EmergencyPage() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  const canManageCamps = Boolean(user && (user.role === 'ADMIN' || user.role === 'STAFF_MEDICAL'));
  const canManageSos = Boolean(
    user && (user.role === 'ADMIN' || user.role === 'STAFF_MEDICAL' || user.role === 'STAFF_POLICE')
  );

  const [activeTab, setActiveTab] = useState('sos');

  // SOS Submit + Track State
  const [ghats, setGhats] = useState([]);
  const [reporterName, setReporterName] = useState(null);
  const [reporterPhone, setReporterPhone] = useState(null);
  const effectiveReporterName = reporterName ?? user?.fullName ?? '';
  const effectiveReporterPhone = reporterPhone ?? user?.mobileNumber ?? '';
  const [city, setCity] = useState('NASHIK');
  const [ghatCode, setGhatCode] = useState('');
  const [locationDetails, setLocationDetails] = useState('');
  const [emergencyType, setEmergencyType] = useState('MEDICAL');
  const [description, setDescription] = useState('');
  const [sosSubmitting, setSosSubmitting] = useState(false);
  const [sosError, setSosError] = useState('');
  const [createdSos, setCreatedSos] = useState(null);

  const [trackCode, setTrackCode] = useState('');
  const [trackedSos, setTrackedSos] = useState(null);
  const [trackError, setTrackError] = useState('');
  const [mySosList, setMySosList] = useState([]);

  // Medical Camps State
  const [campCity, setCampCity] = useState('ALL');
  const [campType, setCampType] = useState('ALL');
  const [campOpenOnly, setCampOpenOnly] = useState(false);
  const [camps, setCamps] = useState([]);
  const [campEdits, setCampEdits] = useState({});
  const [campsLoading, setCampsLoading] = useState(false);
  const [campsError, setCampsError] = useState('');

  // Staff SOS Queue State
  const [staffSosList, setStaffSosList] = useState([]);
  const [staffSosEdits, setStaffSosEdits] = useState({});
  const [staffFilterStatus, setStaffFilterStatus] = useState('ALL');

  useEffect(() => {
    publicApi.getGhats().then(setGhats).catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    if (!user) {
      return () => {
        active = false;
      };
    }
    medicalApi
      .getMySos()
      .then((list) => {
        if (active) setMySosList(list);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    if (activeTab !== 'camps') return;
    let active = true;
    medicalApi
      .getCamps({ city: campCity, campType, openOnly: campOpenOnly })
      .then((data) => {
        if (!active) return;
        setCamps(data);
        const map = {};
        data.forEach((c) => {
          map[c.code] = {
            availableBeds: c.availableBeds,
            ambulancesAvailable: c.ambulancesAvailable,
            open: c.open
          };
        });
        setCampEdits(map);
        setCampsError('');
      })
      .catch((err) => {
        if (active) setCampsError(err.message);
      })
      .finally(() => {
        if (active) setCampsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeTab, campCity, campType, campOpenOnly]);

  useEffect(() => {
    if (activeTab !== 'dispatch' || !canManageSos) return;
    let active = true;
    medicalApi
      .getStaffSos({ status: staffFilterStatus })
      .then((data) => {
        if (!active) return;
        setStaffSosList(data);
        const map = {};
        data.forEach((s) => {
          map[s.ticketCode] = {
            status: s.status,
            assignedUnit: s.assignedUnit || '',
            resolutionNotes: s.resolutionNotes || ''
          };
        });
        setStaffSosEdits(map);
      })
      .catch((err) => {
        if (active) setSosError(err.message);
      });
    return () => {
      active = false;
    };
  }, [activeTab, staffFilterStatus, canManageSos]);

  const handleSubmitSos = async (e) => {
    e.preventDefault();
    setSosSubmitting(true);
    setSosError('');
    setCreatedSos(null);
    try {
      const created = await medicalApi.submitSos({
        reporterName: effectiveReporterName,
        reporterPhone: effectiveReporterPhone,
        city,
        ghatCode: ghatCode || null,
        locationDetails,
        emergencyType,
        description
      });
      setCreatedSos(created);
      setTrackCode(created.ticketCode);
      setLocationDetails('');
      setDescription('');
      if (user) {
        setMySosList((prev) => [created, ...prev]);
      }
    } catch (err) {
      setSosError(err.message);
    } finally {
      setSosSubmitting(false);
    }
  };

  const handleTrackSos = async (e) => {
    e.preventDefault();
    if (!trackCode.trim()) return;
    setTrackError('');
    setTrackedSos(null);
    try {
      const data = await medicalApi.trackSos(trackCode.trim());
      setTrackedSos(data);
    } catch (err) {
      setTrackError(err.message);
    }
  };

  const handleCampUpdate = async (code) => {
    const edit = campEdits[code];
    if (!edit) return;
    try {
      const updated = await medicalApi.updateCampStatus(code, {
        availableBeds: Number(edit.availableBeds),
        ambulancesAvailable: Number(edit.ambulancesAvailable),
        open: Boolean(edit.open)
      });
      setCamps((prev) => prev.map((c) => (c.code === code ? updated : c)));
    } catch (err) {
      setCampsError(err.message);
    }
  };

  const handleSosStaffUpdate = async (ticketCode) => {
    const edit = staffSosEdits[ticketCode];
    if (!edit) return;
    try {
      const updated = await medicalApi.updateSos(ticketCode, edit);
      setStaffSosList((prev) => prev.map((s) => (s.ticketCode === ticketCode ? updated : s)));
    } catch (err) {
      setSosError(err.message);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.emergencyTitle}</h1>
          <p>{t.emergencyDesc}</p>
        </div>

        <div className="tabs">
          <button
            type="button"
            className={`tab-btn${activeTab === 'sos' ? ' active' : ''}`}
            onClick={() => setActiveTab('sos')}
          >
            {t.tabSos}
          </button>
          <button
            type="button"
            className={`tab-btn${activeTab === 'camps' ? ' active' : ''}`}
            onClick={() => setActiveTab('camps')}
          >
            {t.tabMedicalCamps}
          </button>
          {canManageSos && (
            <button
              type="button"
              className={`tab-btn${activeTab === 'dispatch' ? ' active' : ''}`}
              onClick={() => setActiveTab('dispatch')}
            >
              {t.tabSosDispatch}
            </button>
          )}
        </div>

        {activeTab === 'sos' && (
          <div style={{ display: 'grid', gap: 24 }}>
            <div className="card" style={{ borderTop: '5px solid #dc2626' }}>
              <h2 style={{ margin: 0, color: '#991b1b' }}>{t.sosSubmitTitle}</h2>
              {sosError && <div className="alert-error">{sosError}</div>}
              {createdSos && (
                <div className="alert-success">
                  <strong>{createdSos.ticketCode}</strong> — {createdSos.status} ({createdSos.emergencyType})
                </div>
              )}

              <form onSubmit={handleSubmitSos} style={{ display: 'grid', gap: 14 }}>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="sos-name">{t.reporterName}</label>
                    <input
                      id="sos-name"
                      type="text"
                      required
                      value={effectiveReporterName}
                      onChange={(e) => setReporterName(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="sos-phone">{t.reporterPhone}</label>
                    <input
                      id="sos-phone"
                      type="tel"
                      required
                      pattern="[0-9]{10,15}"
                      value={effectiveReporterPhone}
                      onChange={(e) => setReporterPhone(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="sos-city">{t.filterCity}</label>
                    <select id="sos-city" value={city} onChange={(e) => setCity(e.target.value)}>
                      <option value="NASHIK">{t.nashik}</option>
                      <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="sos-type">{t.emergencyType}</label>
                    <select
                      id="sos-type"
                      value={emergencyType}
                      onChange={(e) => setEmergencyType(e.target.value)}
                    >
                      <option value="MEDICAL">Medical Emergency</option>
                      <option value="CROWD_CRUSH">Crowd Pressure / Stampede Risk</option>
                      <option value="POLICE_HELP">Police / Security Assistance</option>
                      <option value="MISSING_ELDERLY_CHILD">Separated Child / Elderly</option>
                      <option value="FIRE_SAFETY">Fire / Electrical Hazard</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="sos-ghat">{t.preferredGhat}</label>
                    <select id="sos-ghat" value={ghatCode} onChange={(e) => setGhatCode(e.target.value)}>
                      <option value="">-- {t.all} --</option>
                      {ghats.map((g) => (
                        <option key={g.code} value={g.code}>
                          {pickLocalized(g.name, lang)} ({g.city})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="sos-location">{t.locationDetails}</label>
                    <input
                      id="sos-location"
                      type="text"
                      required
                      value={locationDetails}
                      onChange={(e) => setLocationDetails(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="sos-desc">{t.descriptionLabel}</label>
                  <input
                    id="sos-desc"
                    type="text"
                    required
                    minLength={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-saffron" disabled={sosSubmitting}>
                  {t.sendSosBtn}
                </button>
              </form>
            </div>

            <div className="card">
              <h3 style={{ margin: 0, color: 'var(--maroon)' }}>{t.sosTrackTitle}</h3>
              <form onSubmit={handleTrackSos} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  value={trackCode}
                  onChange={(e) => setTrackCode(e.target.value)}
                  placeholder={t.sosTicketPlaceholder}
                  style={{
                    flex: 1,
                    minWidth: 220,
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-cream)'
                  }}
                />
                <button type="submit" className="btn btn-secondary">{t.trackBtn}</button>
              </form>

              {trackError && <div className="alert-error">{trackError}</div>}
              {trackedSos && (
                <div className="pass-code-banner">
                  <div>
                    <div className="pass-code-text">{trackedSos.ticketCode}</div>
                    <div className="card__meta">
                      {trackedSos.emergencyType} • {trackedSos.city} — {trackedSos.locationDetails}
                    </div>
                    {trackedSos.assignedUnit && (
                      <div className="card__meta">
                        <strong>{t.assignedUnitLabel}:</strong> {trackedSos.assignedUnit}
                      </div>
                    )}
                    {trackedSos.resolutionNotes && (
                      <div className="card__meta">{trackedSos.resolutionNotes}</div>
                    )}
                  </div>
                  <span className={`badge ${sosStatusBadge(trackedSos.status)}`}>{trackedSos.status}</span>
                </div>
              )}
            </div>

            {user && mySosList.length > 0 && (
              <div>
                <h3 style={{ color: 'var(--maroon)' }}>{t.mySosTitle}</h3>
                <div className="cards-grid">
                  {mySosList.map((s) => (
                    <article key={s.ticketCode} className="card">
                      <div className="card__top">
                        <span className="pass-code-text">{s.ticketCode}</span>
                        <span className={`badge ${sosStatusBadge(s.status)}`}>{s.status}</span>
                      </div>
                      <div className="card__meta">
                        {s.emergencyType} • {s.city} — {s.locationDetails}
                      </div>
                      <p style={{ margin: 0, fontSize: '0.9rem' }}>{s.description}</p>
                      {s.assignedUnit && (
                        <div className="card__meta">
                          <strong>{t.assignedUnitLabel}:</strong> {s.assignedUnit}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'camps' && (
          <>
            <div className="filter-bar">
              <div className="filter-group">
                <label htmlFor="camp-city">{t.filterCity}</label>
                <select id="camp-city" value={campCity} onChange={(e) => setCampCity(e.target.value)}>
                  <option value="ALL">{t.all}</option>
                  <option value="NASHIK">{t.nashik}</option>
                  <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="camp-type">{t.campTypeLabel}</label>
                <select id="camp-type" value={campType} onChange={(e) => setCampType(e.target.value)}>
                  <option value="ALL">{t.all}</option>
                  <option value="BASE_HOSPITAL">Base Hospital</option>
                  <option value="MEDICAL_CAMP">Medical Camp</option>
                  <option value="FIRST_AID_POST">First-Aid Post</option>
                </select>
              </div>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={campOpenOnly}
                  onChange={(e) => setCampOpenOnly(e.target.checked)}
                />
                {t.openOnly}
              </label>
            </div>

            {campsLoading && <div className="state-box">{t.loading}</div>}
            {!campsLoading && campsError && <div className="alert-error">{campsError}</div>}

            {!campsLoading && (
              <div className="cards-grid">
                {camps.map((camp) => (
                  <article key={camp.code} className="card">
                    <div className="card__top">
                      <span className="badge badge-city">
                        {camp.city === 'NASHIK' ? t.nashik : t.trimbakeshwar}
                      </span>
                      <div style={{ display: 'flex', gap: 6 }}>
                        {camp.is24x7 && <span className="badge badge-shahi">24x7</span>}
                        <span className={`badge ${camp.open ? 'badge-open' : 'badge-closed'}`}>
                          {camp.open ? t.open : t.closed}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="card__title">{pickLocalized(camp.name, lang)}</h3>
                      <div className="card__meta">
                        {camp.campType} • {camp.zoneName}
                      </div>
                    </div>

                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {pickLocalized(camp.address, lang)}
                    </p>

                    <div className="amenities-row">
                      <span className="amenity-chip">
                        {t.bedsAvailable}: <strong>{camp.availableBeds}</strong> / {camp.totalBeds}
                      </span>
                      <span className="amenity-chip">
                        {t.ambulancesLabel}: <strong>{camp.ambulancesAvailable}</strong>
                      </span>
                      <span className="amenity-chip">Tel: {camp.contactPhone}</span>
                    </div>

                    {canManageCamps && campEdits[camp.code] && (
                      <div
                        style={{
                          borderTop: '1px solid var(--border-color)',
                          paddingTop: 10,
                          display: 'grid',
                          gap: 8
                        }}
                      >
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                          <div className="form-field">
                            <label>{t.bedsAvailable}</label>
                            <input
                              type="number"
                              min={0}
                              max={camp.totalBeds}
                              value={campEdits[camp.code].availableBeds}
                              onChange={(e) =>
                                setCampEdits((prev) => ({
                                  ...prev,
                                  [camp.code]: { ...prev[camp.code], availableBeds: e.target.value }
                                }))
                              }
                            />
                          </div>
                          <div className="form-field">
                            <label>{t.ambulancesLabel}</label>
                            <input
                              type="number"
                              min={0}
                              value={campEdits[camp.code].ambulancesAvailable}
                              onChange={(e) =>
                                setCampEdits((prev) => ({
                                  ...prev,
                                  [camp.code]: { ...prev[camp.code], ambulancesAvailable: e.target.value }
                                }))
                              }
                            />
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <label style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: '0.85rem' }}>
                            <input
                              type="checkbox"
                              checked={campEdits[camp.code].open}
                              onChange={(e) =>
                                setCampEdits((prev) => ({
                                  ...prev,
                                  [camp.code]: { ...prev[camp.code], open: e.target.checked }
                                }))
                              }
                            />
                            {t.open}
                          </label>
                          <button
                            type="button"
                            className="btn btn-saffron"
                            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                            onClick={() => handleCampUpdate(camp.code)}
                          >
                            {t.updateCampBtn}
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

        {activeTab === 'dispatch' && canManageSos && (
          <div>
            <div className="filter-bar">
              <div className="filter-group">
                <label htmlFor="staff-sos-status">Status</label>
                <select
                  id="staff-sos-status"
                  value={staffFilterStatus}
                  onChange={(e) => setStaffFilterStatus(e.target.value)}
                >
                  <option value="ALL">{t.all}</option>
                  <option value="OPEN">OPEN</option>
                  <option value="DISPATCHED">DISPATCHED</option>
                  <option value="RESOLVED">RESOLVED</option>
                </select>
              </div>
            </div>

            {staffSosList.length === 0 ? (
              <div className="state-box">{t.noResults}</div>
            ) : (
              <div className="cards-grid">
                {staffSosList.map((s) => (
                  <article key={s.ticketCode} className="card">
                    <div className="card__top">
                      <span className="pass-code-text">{s.ticketCode}</span>
                      <span className={`badge ${sosStatusBadge(s.status)}`}>{s.status}</span>
                    </div>
                    <div className="card__meta">
                      <strong>{s.emergencyType}</strong> • {s.city} — {s.locationDetails}
                    </div>
                    <div className="card__meta">
                      {s.reporterName} ({s.reporterPhone})
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>{s.description}</p>

                    {staffSosEdits[s.ticketCode] && (
                      <div style={{ display: 'grid', gap: 8, borderTop: '1px solid var(--border-color)', paddingTop: 10 }}>
                        <div className="form-field">
                          <label>Status</label>
                          <select
                            value={staffSosEdits[s.ticketCode].status}
                            onChange={(e) =>
                              setStaffSosEdits((prev) => ({
                                ...prev,
                                [s.ticketCode]: { ...prev[s.ticketCode], status: e.target.value }
                              }))
                            }
                          >
                            <option value="OPEN">OPEN</option>
                            <option value="DISPATCHED">DISPATCHED</option>
                            <option value="RESOLVED">RESOLVED</option>
                          </select>
                        </div>
                        <div className="form-field">
                          <label>{t.assignedUnitLabel}</label>
                          <input
                            type="text"
                            value={staffSosEdits[s.ticketCode].assignedUnit}
                            onChange={(e) =>
                              setStaffSosEdits((prev) => ({
                                ...prev,
                                [s.ticketCode]: { ...prev[s.ticketCode], assignedUnit: e.target.value }
                              }))
                            }
                          />
                        </div>
                        <div className="form-field">
                          <label>{t.resolutionNotesLabel}</label>
                          <input
                            type="text"
                            value={staffSosEdits[s.ticketCode].resolutionNotes}
                            onChange={(e) =>
                              setStaffSosEdits((prev) => ({
                                ...prev,
                                [s.ticketCode]: { ...prev[s.ticketCode], resolutionNotes: e.target.value }
                              }))
                            }
                          />
                        </div>
                        <button
                          type="button"
                          className="btn btn-saffron"
                          onClick={() => handleSosStaffUpdate(s.ticketCode)}
                        >
                          {t.updateTicketBtn}
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
