import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi, publicApi } from '../../services/apiClient';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';

export default function AdminDashboardPage() {
  const { user, isStaffOrAdmin } = useAuth();
  const { lang, t } = useLanguage();

  const isAdmin = Boolean(user && user.role === 'ADMIN');
  const canControlGhats = Boolean(
    user && (user.role === 'ADMIN' || user.role === 'STAFF_POLICE' || user.role === 'STAFF_TRANSPORT')
  );

  const [tab, setTab] = useState('overview');
  const [summary, setSummary] = useState(null);
  const [ghats, setGhats] = useState([]);
  const [ghatEdits, setGhatEdits] = useState({});
  const [advisories, setAdvisories] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Publish Advisory Form
  const [advCity, setAdvCity] = useState('ALL');
  const [advSeverity, setAdvSeverity] = useState('INFO');
  const [advCategory, setAdvCategory] = useState('CROWD');
  const [advTitleEn, setAdvTitleEn] = useState('');
  const [advTitleMr, setAdvTitleMr] = useState('');
  const [advTitleHi, setAdvTitleHi] = useState('');
  const [advMsgEn, setAdvMsgEn] = useState('');
  const [advMsgMr, setAdvMsgMr] = useState('');
  const [advMsgHi, setAdvMsgHi] = useState('');

  // Create Staff Form
  const [staffName, setStaffName] = useState('');
  const [staffMobile, setStaffMobile] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffRole, setStaffRole] = useState('STAFF_POLICE');
  const [staffCity, setStaffCity] = useState('NASHIK');

  useEffect(() => {
    if (!isStaffOrAdmin) return;
    let active = true;

    if (tab === 'overview') {
      adminApi
        .getCommandSummary()
        .then((data) => {
          if (active) {
            setSummary(data);
            setError('');
          }
        })
        .catch((err) => {
          if (active) setError(err.message);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    } else if (tab === 'ghats' && canControlGhats) {
      publicApi
        .getGhats()
        .then((data) => {
          if (!active) return;
          setGhats(data);
          const map = {};
          data.forEach((g) => {
            map[g.code] = { crowdLevel: g.crowdLevel, open: g.open };
          });
          setGhatEdits(map);
        })
        .catch((err) => {
          if (active) setError(err.message);
        });
    } else if (tab === 'advisories' && isAdmin) {
      adminApi
        .getAllAdvisories()
        .then((data) => {
          if (active) setAdvisories(data);
        })
        .catch((err) => {
          if (active) setError(err.message);
        });
    } else if (tab === 'users' && isAdmin) {
      adminApi
        .getUsers()
        .then((data) => {
          if (active) setUsers(data);
        })
        .catch((err) => {
          if (active) setError(err.message);
        });
    }

    return () => {
      active = false;
    };
  }, [tab, isStaffOrAdmin, isAdmin, canControlGhats]);

  if (!user || !isStaffOrAdmin) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="state-box">
            <h2>{t.adminTitle}</h2>
            <p>{t.accessDeniedMsg}</p>
          </div>
        </div>
      </section>
    );
  }

  const handleSaveGhat = async (code) => {
    const edit = ghatEdits[code];
    if (!edit) return;
    setError('');
    setNotice('');
    try {
      const updated = await adminApi.updateGhatStatus(code, edit);
      setGhats((prev) => prev.map((g) => (g.code === code ? updated : g)));
      setNotice(`Updated ${code}: ${updated.crowdLevel}, Open=${updated.open}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePublishAdvisory = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    try {
      const created = await adminApi.publishAdvisory({
        city: advCity,
        severity: advSeverity,
        category: advCategory,
        titleEn: advTitleEn,
        titleMr: advTitleMr,
        titleHi: advTitleHi,
        messageEn: advMsgEn,
        messageMr: advMsgMr,
        messageHi: advMsgHi
      });
      setAdvisories((prev) => [created, ...prev]);
      setAdvTitleEn('');
      setAdvTitleMr('');
      setAdvTitleHi('');
      setAdvMsgEn('');
      setAdvMsgMr('');
      setAdvMsgHi('');
      setNotice(`Published advisory #${created.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleAdvisory = async (id) => {
    setError('');
    try {
      const updated = await adminApi.toggleAdvisory(id);
      setAdvisories((prev) => prev.map((a) => (a.id === id ? updated : a)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');
    try {
      const created = await adminApi.createStaff({
        fullName: staffName,
        mobileNumber: staffMobile,
        email: staffEmail,
        password: staffPassword,
        role: staffRole,
        cityAssigned: staffCity
      });
      setUsers((prev) => [created, ...prev]);
      setStaffName('');
      setStaffMobile('');
      setStaffEmail('');
      setStaffPassword('');
      setNotice(`Created ${created.role}: ${created.email}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleUser = async (u) => {
    setError('');
    try {
      const updated = await adminApi.updateUserActive(u.id, !u.active);
      setUsers((prev) => prev.map((item) => (item.id === u.id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.adminTitle}</h1>
          <p>{t.adminDesc}</p>
        </div>

        <div className="tabs" style={{ flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`tab-btn${tab === 'overview' ? ' active' : ''}`}
            onClick={() => setTab('overview')}
          >
            {t.tabOverview}
          </button>
          {canControlGhats && (
            <button
              type="button"
              className={`tab-btn${tab === 'ghats' ? ' active' : ''}`}
              onClick={() => setTab('ghats')}
            >
              {t.tabGhatControl}
            </button>
          )}
          {isAdmin && (
            <>
              <button
                type="button"
                className={`tab-btn${tab === 'advisories' ? ' active' : ''}`}
                onClick={() => setTab('advisories')}
              >
                {t.tabAdvisoriesMgr}
              </button>
              <button
                type="button"
                className={`tab-btn${tab === 'users' ? ' active' : ''}`}
                onClick={() => setTab('users')}
              >
                {t.tabStaffMgr}
              </button>
            </>
          )}
        </div>

        {error && <div className="alert-error" style={{ marginBottom: 16 }}>{error}</div>}
        {notice && <div className="alert-success" style={{ marginBottom: 16 }}>{notice}</div>}

        {tab === 'overview' && (
          <>
            {loading && <div className="state-box">{t.loading}</div>}
            {!loading && summary && (
              <div style={{ display: 'grid', gap: 24 }}>
                <div className="cards-grid">
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.openGhats} / {summary.totalGhats}</div>
                    <div className="stat-card__label">{t.statOpenGhats} ({summary.highCrowdGhats} High/Critical)</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.verifiedPasses} / {summary.totalPasses}</div>
                    <div className="stat-card__label">{t.navPass} (Verified / Total)</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.openSos} / {summary.dispatchedSos}</div>
                    <div className="stat-card__label">SOS (Open / Dispatched)</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.openLostFound}</div>
                    <div className="stat-card__label">{t.navLostFound} (Active)</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.availableMedicalBeds} / {summary.totalMedicalBeds}</div>
                    <div className="stat-card__label">{t.bedsAvailable} ({summary.availableAmbulances} Ambulances)</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.activeAdvisories}</div>
                    <div className="stat-card__label">{t.advisoriesTitle}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.availableParkingSlots.toLocaleString()}</div>
                    <div className="stat-card__label">{t.slotsAvailable}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card__value">{summary.availableStaySpots.toLocaleString()}</div>
                    <div className="stat-card__label">{t.spotsAvailable}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to="/verify-pass" className="btn btn-secondary">{t.navVerify}</Link>
                  <Link to="/transport" className="btn btn-secondary">{t.navTransport}</Link>
                  <Link to="/stays" className="btn btn-secondary">{t.navStays}</Link>
                  <Link to="/emergency" className="btn btn-secondary">{t.navEmergency}</Link>
                  <Link to="/lost-found" className="btn btn-secondary">{t.navLostFound}</Link>
                </div>

                <div className="card">
                  <h2 style={{ margin: 0, color: 'var(--maroon)' }}>{t.auditLogTitle}</h2>
                  {summary.recentAuditLogs.length === 0 ? (
                    <p className="card__meta">No operational changes logged yet.</p>
                  ) : (
                    <div style={{ overflowX: 'auto' }}>
                      <table className="members-table">
                        <thead>
                          <tr>
                            <th>Actor</th>
                            <th>Role</th>
                            <th>Action</th>
                            <th>Target</th>
                            <th>Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          {summary.recentAuditLogs.map((log) => (
                            <tr key={log.id}>
                              <td>{log.actorName}</td>
                              <td><span className="badge badge-city">{log.actorRole}</span></td>
                              <td><strong>{log.actionType}</strong></td>
                              <td>{log.targetRef || '—'}</td>
                              <td>{log.details}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {tab === 'ghats' && canControlGhats && (
          <div className="cards-grid">
            {ghats.map((g) => (
              <article key={g.code} className="card">
                <div className="card__top">
                  <span className="badge badge-city">{g.city}</span>
                  <span className={`badge ${g.open ? 'badge-open' : 'badge-closed'}`}>
                    {g.open ? t.open : t.closed}
                  </span>
                </div>
                <div>
                  <h3 className="card__title">{pickLocalized(g.name, lang)}</h3>
                  <div className="card__meta">{g.code} • {g.zoneName}</div>
                </div>

                {ghatEdits[g.code] && (
                  <div style={{ display: 'grid', gap: 10 }}>
                    <div className="form-field">
                      <label>{t.filterCrowd}</label>
                      <select
                        value={ghatEdits[g.code].crowdLevel}
                        onChange={(e) =>
                          setGhatEdits((prev) => ({
                            ...prev,
                            [g.code]: { ...prev[g.code], crowdLevel: e.target.value }
                          }))
                        }
                      >
                        <option value="LOW">LOW</option>
                        <option value="MODERATE">MODERATE</option>
                        <option value="HIGH">HIGH</option>
                        <option value="CRITICAL">CRITICAL</option>
                      </select>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label style={{ display: 'flex', gap: 6, alignItems: 'center', fontWeight: 600 }}>
                        <input
                          type="checkbox"
                          checked={ghatEdits[g.code].open}
                          onChange={(e) =>
                            setGhatEdits((prev) => ({
                              ...prev,
                              [g.code]: { ...prev[g.code], open: e.target.checked }
                            }))
                          }
                        />
                        {t.open}
                      </label>
                      <button
                        type="button"
                        className="btn btn-saffron"
                        style={{ padding: '7px 14px' }}
                        onClick={() => handleSaveGhat(g.code)}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {tab === 'advisories' && isAdmin && (
          <div style={{ display: 'grid', gap: 24 }}>
            <div className="card">
              <h2 style={{ margin: 0, color: 'var(--maroon)' }}>{t.publishAdvisoryTitle}</h2>
              <form onSubmit={handlePublishAdvisory} style={{ display: 'grid', gap: 14 }}>
                <div className="form-grid">
                  <div className="form-field">
                    <label>City</label>
                    <select value={advCity} onChange={(e) => setAdvCity(e.target.value)}>
                      <option value="ALL">ALL</option>
                      <option value="NASHIK">NASHIK</option>
                      <option value="TRIMBAKESHWAR">TRIMBAKESHWAR</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Severity</label>
                    <select value={advSeverity} onChange={(e) => setAdvSeverity(e.target.value)}>
                      <option value="INFO">INFO</option>
                      <option value="WARNING">WARNING</option>
                      <option value="URGENT">URGENT</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Category</label>
                    <input
                      type="text"
                      required
                      value={advCategory}
                      onChange={(e) => setAdvCategory(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label>Title (EN) *</label>
                    <input type="text" required value={advTitleEn} onChange={(e) => setAdvTitleEn(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Title (MR optional)</label>
                    <input type="text" value={advTitleMr} onChange={(e) => setAdvTitleMr(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Title (HI optional)</label>
                    <input type="text" value={advTitleHi} onChange={(e) => setAdvTitleHi(e.target.value)} />
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label>Message (EN) *</label>
                    <input type="text" required minLength={5} value={advMsgEn} onChange={(e) => setAdvMsgEn(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Message (MR optional)</label>
                    <input type="text" value={advMsgMr} onChange={(e) => setAdvMsgMr(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Message (HI optional)</label>
                    <input type="text" value={advMsgHi} onChange={(e) => setAdvMsgHi(e.target.value)} />
                  </div>
                </div>

                <button type="submit" className="btn btn-saffron">{t.publishAdvisoryTitle}</button>
              </form>
            </div>

            <div className="advisory-list">
              {advisories.map((adv) => (
                <article key={adv.id} className={`advisory-item ${adv.severity.toLowerCase()}`}>
                  <div className="card__top">
                    <div>
                      <strong>{pickLocalized(adv.title, lang)}</strong>
                      <div className="card__meta">{adv.city} • {adv.severity} • {adv.category}</div>
                    </div>
                    <button
                      type="button"
                      className={`btn ${adv.active ? 'btn-danger' : 'btn-saffron'}`}
                      style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                      onClick={() => handleToggleAdvisory(adv.id)}
                    >
                      {adv.active ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                  <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)' }}>
                    {pickLocalized(adv.message, lang)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === 'users' && isAdmin && (
          <div style={{ display: 'grid', gap: 24 }}>
            <div className="card">
              <h2 style={{ margin: 0, color: 'var(--maroon)' }}>{t.createStaffTitle}</h2>
              <form onSubmit={handleCreateStaff} style={{ display: 'grid', gap: 14 }}>
                <div className="form-grid">
                  <div className="form-field">
                    <label>{t.fullNameLabel}</label>
                    <input type="text" required value={staffName} onChange={(e) => setStaffName(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>{t.mobileLabel}</label>
                    <input type="tel" required pattern="[0-9]{10,15}" value={staffMobile} onChange={(e) => setStaffMobile(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Email</label>
                    <input type="email" required value={staffEmail} onChange={(e) => setStaffEmail(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>{t.passwordLabel}</label>
                    <input type="password" required minLength={6} value={staffPassword} onChange={(e) => setStaffPassword(e.target.value)} />
                  </div>
                  <div className="form-field">
                    <label>Role</label>
                    <select value={staffRole} onChange={(e) => setStaffRole(e.target.value)}>
                      <option value="STAFF_POLICE">STAFF_POLICE</option>
                      <option value="STAFF_MEDICAL">STAFF_MEDICAL</option>
                      <option value="STAFF_TRANSPORT">STAFF_TRANSPORT</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Assigned City</label>
                    <select value={staffCity} onChange={(e) => setStaffCity(e.target.value)}>
                      <option value="NASHIK">NASHIK</option>
                      <option value="TRIMBAKESHWAR">TRIMBAKESHWAR</option>
                      <option value="ALL">ALL</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn btn-saffron">{t.createStaffTitle}</button>
              </form>
            </div>

            <div className="card" style={{ overflowX: 'auto' }}>
              <table className="members-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>City</th>
                    <th>Mobile / Email</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.fullName}</td>
                      <td><span className="badge badge-city">{u.role}</span></td>
                      <td>{u.cityAssigned}</td>
                      <td>{u.mobileNumber} / {u.email || '—'}</td>
                      <td>
                        <span className={`badge ${u.active ? 'badge-open' : 'badge-closed'}`}>
                          {u.active ? 'ACTIVE' : 'INACTIVE'}
                        </span>
                      </td>
                      <td>
                        {u.id !== user.id && (
                          <button
                            type="button"
                            className={`btn ${u.active ? 'btn-danger' : 'btn-secondary'}`}
                            style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                            onClick={() => handleToggleUser(u)}
                          >
                            {u.active ? 'Deactivate' : 'Activate'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
