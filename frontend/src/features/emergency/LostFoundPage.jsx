import { useCallback, useEffect, useState } from 'react';
import { medicalApi } from '../../services/apiClient';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';

function caseStatusBadge(status) {
  if (status === 'REUNITED' || status === 'CLOSED') return 'badge-open';
  if (status === 'MATCHED') return 'badge-verified';
  return 'badge-moderate';
}

export default function LostFoundPage() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const canManageCases = Boolean(
    user && (user.role === 'ADMIN' || user.role === 'STAFF_POLICE' || user.role === 'STAFF_MEDICAL')
  );

  // Filters
  const [city, setCity] = useState('ALL');
  const [reportType, setReportType] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [q, setQ] = useState('');

  const [cases, setCases] = useState([]);
  const [staffEdits, setStaffEdits] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Submit form state
  const [formType, setFormType] = useState('MISSING_PERSON');
  const [formCity, setFormCity] = useState('NASHIK');
  const [lastSeenLocation, setLastSeenLocation] = useState('');
  const [subjectName, setSubjectName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('MALE');
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState(null);
  const [reporterPhone, setReporterPhone] = useState(null);
  const effectiveReporterName = reporterName ?? user?.fullName ?? '';
  const effectiveReporterPhone = reporterPhone ?? user?.mobileNumber ?? '';
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');

  const applyCasesData = useCallback(
    (data) => {
      setCases(data);
      if (canManageCases) {
        const map = {};
        data.forEach((c) => {
          map[c.caseCode] = { status: c.status, staffNotes: c.staffNotes || '' };
        });
        setStaffEdits(map);
      }
    },
    [canManageCases]
  );

  const loadCases = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const fetcher = canManageCases ? medicalApi.getLostFoundStaff : medicalApi.getLostFoundPublic;
      const data = await fetcher({ city, reportType, status, q });
      applyCasesData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [canManageCases, city, reportType, status, q, applyCasesData]);

  useEffect(() => {
    let active = true;
    const fetcher = canManageCases ? medicalApi.getLostFoundStaff : medicalApi.getLostFoundPublic;
    fetcher({ city, reportType, status })
      .then((data) => {
        if (!active) return;
        applyCasesData(data);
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
  }, [city, reportType, status, canManageCases, applyCasesData]);

  const isPersonReport = formType === 'MISSING_PERSON' || formType === 'FOUND_PERSON';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSubmitMsg('');
    try {
      const created = await medicalApi.submitLostFound({
        reportType: formType,
        city: formCity,
        lastSeenLocation,
        subjectName,
        age: isPersonReport && age !== '' ? Number(age) : null,
        gender: isPersonReport ? gender : null,
        description,
        reporterName: effectiveReporterName,
        reporterPhone: effectiveReporterPhone
      });
      setSubmitMsg(created.caseCode);
      setSubjectName('');
      setLastSeenLocation('');
      setDescription('');
      setAge('');
      loadCases();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStaffUpdate = async (caseCode) => {
    const edit = staffEdits[caseCode];
    if (!edit) return;
    try {
      const updated = await medicalApi.updateLostFound(caseCode, edit);
      setCases((prev) => prev.map((c) => (c.caseCode === caseCode ? updated : c)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.lostFoundTitle}</h1>
          <p>{t.lostFoundDesc}</p>
        </div>

        <div className="card" style={{ marginBottom: 28 }}>
          <h2 style={{ margin: 0, color: 'var(--maroon)' }}>{t.reportCaseTitle}</h2>
          {error && <div className="alert-error">{error}</div>}
          {submitMsg && <div className="alert-success">Case Registered: <strong>{submitMsg}</strong></div>}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="lf-type">{t.reportTypeLabel}</label>
                <select id="lf-type" value={formType} onChange={(e) => setFormType(e.target.value)}>
                  <option value="MISSING_PERSON">Missing Person</option>
                  <option value="FOUND_PERSON">Found Person</option>
                  <option value="LOST_ITEM">Lost Belonging / Item</option>
                  <option value="FOUND_ITEM">Found Belonging / Item</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="lf-city">{t.filterCity}</label>
                <select id="lf-city" value={formCity} onChange={(e) => setFormCity(e.target.value)}>
                  <option value="NASHIK">{t.nashik}</option>
                  <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="lf-subject">{t.subjectNameLabel}</label>
                <input
                  id="lf-subject"
                  type="text"
                  required
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="lf-location">{t.lastSeenLocation}</label>
                <input
                  id="lf-location"
                  type="text"
                  required
                  value={lastSeenLocation}
                  onChange={(e) => setLastSeenLocation(e.target.value)}
                />
              </div>

              {isPersonReport && (
                <>
                  <div className="form-field">
                    <label htmlFor="lf-age">{t.memberAge}</label>
                    <input
                      id="lf-age"
                      type="number"
                      min={0}
                      max={120}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="lf-gender">{t.memberGender}</label>
                    <select id="lf-gender" value={gender} onChange={(e) => setGender(e.target.value)}>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                </>
              )}

              <div className="form-field">
                <label htmlFor="lf-rname">{t.reporterName}</label>
                <input
                  id="lf-rname"
                  type="text"
                  required
                  value={effectiveReporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="lf-rphone">{t.reporterPhone}</label>
                <input
                  id="lf-rphone"
                  type="tel"
                  required
                  pattern="[0-9]{10,15}"
                  value={effectiveReporterPhone}
                  onChange={(e) => setReporterPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="lf-desc">{t.descriptionLabel}</label>
              <input
                id="lf-desc"
                type="text"
                required
                minLength={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-saffron" disabled={submitting}>
              {t.submitReportBtn}
            </button>
          </form>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadCases();
          }}
          className="filter-bar"
        >
          <div className="filter-group">
            <label htmlFor="lf-f-city">{t.filterCity}</label>
            <select id="lf-f-city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="NASHIK">{t.nashik}</option>
              <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="lf-f-type">{t.reportTypeLabel}</label>
            <select id="lf-f-type" value={reportType} onChange={(e) => setReportType(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="MISSING_PERSON">Missing Person</option>
              <option value="FOUND_PERSON">Found Person</option>
              <option value="LOST_ITEM">Lost Item</option>
              <option value="FOUND_ITEM">Found Item</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="lf-f-status">Status</label>
            <select id="lf-f-status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="ALL">{t.all}</option>
              <option value="OPEN">OPEN</option>
              <option value="MATCHED">MATCHED</option>
              <option value="REUNITED">REUNITED</option>
              <option value="CLOSED">CLOSED</option>
            </select>
          </div>

          <div className="filter-group" style={{ flex: 1 }}>
            <label htmlFor="lf-f-q">{t.filterSearch}</label>
            <input
              id="lf-f-q"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.searchCasesPlaceholder}
            />
          </div>

          <button type="submit" className="btn btn-secondary" style={{ marginTop: 16 }}>
            {t.lookupBtn}
          </button>
        </form>

        {loading && <div className="state-box">{t.loading}</div>}
        {!loading && cases.length === 0 && <div className="state-box">{t.noResults}</div>}

        {!loading && cases.length > 0 && (
          <div className="cards-grid">
            {cases.map((c) => (
              <article key={c.caseCode} className="card">
                <div className="card__top">
                  <span className="badge badge-city">{c.reportType}</span>
                  <span className={`badge ${caseStatusBadge(c.status)}`}>{c.status}</span>
                </div>

                <div>
                  <div className="pass-code-text" style={{ fontSize: '0.88rem' }}>{c.caseCode}</div>
                  <h3 className="card__title">{c.subjectName}</h3>
                  <div className="card__meta">
                    {c.city} • {c.lastSeenLocation}
                    {c.age !== null && c.age !== undefined ? ` • ${c.age} yrs` : ''}
                    {c.gender ? ` • ${c.gender}` : ''}
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
                  {c.description}
                </p>

                <div className="card__meta">
                  <strong>{t.reporterName}:</strong> {c.reporterName} ({c.reporterPhone})
                </div>
                {c.staffNotes && (
                  <div className="amenity-chip">
                    <strong>{t.staffNotesLabel}:</strong> {c.staffNotes}
                  </div>
                )}

                {canManageCases && staffEdits[c.caseCode] && (
                  <div style={{ display: 'grid', gap: 8, borderTop: '1px solid var(--border-color)', paddingTop: 10 }}>
                    <div className="form-field">
                      <label>Status</label>
                      <select
                        value={staffEdits[c.caseCode].status}
                        onChange={(e) =>
                          setStaffEdits((prev) => ({
                            ...prev,
                            [c.caseCode]: { ...prev[c.caseCode], status: e.target.value }
                          }))
                        }
                      >
                        <option value="OPEN">OPEN</option>
                        <option value="MATCHED">MATCHED</option>
                        <option value="REUNITED">REUNITED</option>
                        <option value="CLOSED">CLOSED</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label>{t.staffNotesLabel}</label>
                      <input
                        type="text"
                        value={staffEdits[c.caseCode].staffNotes}
                        onChange={(e) =>
                          setStaffEdits((prev) => ({
                            ...prev,
                            [c.caseCode]: { ...prev[c.caseCode], staffNotes: e.target.value }
                          }))
                        }
                      />
                    </div>
                    <button
                      type="button"
                      className="btn btn-saffron"
                      onClick={() => handleStaffUpdate(c.caseCode)}
                    >
                      {t.updateCaseBtn}
                    </button>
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
