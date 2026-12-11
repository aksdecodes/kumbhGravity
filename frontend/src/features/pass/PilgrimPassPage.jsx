import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { passApi, publicApi } from '../../services/apiClient';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { pickLocalized } from '../../utils/translations';
import PassCard from './PassCard';

const emptyMember = () => ({ fullName: '', age: '', gender: 'MALE', idProofLast4: '' });

export default function PilgrimPassPage() {
  const { user, loading: authLoading } = useAuth();
  const { lang, t } = useLanguage();

  const [ghats, setGhats] = useState([]);
  const [passes, setPasses] = useState([]);
  const [loadingPasses, setLoadingPasses] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [targetCity, setTargetCity] = useState('NASHIK');
  const [visitDate, setVisitDate] = useState('2027-08-02');
  const [preferredGhatCode, setPreferredGhatCode] = useState('');
  const [arrivalMode, setArrivalMode] = useState('TRAIN');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  const [members, setMembers] = useState(null);
  const effectiveMembers =
    members ?? [{ fullName: user?.fullName || '', age: '', gender: 'MALE', idProofLast4: '' }];

  useEffect(() => {
    publicApi.getGhats().then(setGhats).catch(() => {});
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    passApi
      .getMyPasses()
      .then((data) => {
        if (active) setPasses(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoadingPasses(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const updateMember = (idx, field, value) => {
    setMembers((prev) =>
      (prev ?? effectiveMembers).map((m, i) => (i === idx ? { ...m, [field]: value } : m))
    );
  };

  const addMember = () => {
    if (effectiveMembers.length < 50) {
      setMembers((prev) => [...(prev ?? effectiveMembers), emptyMember()]);
    }
  };

  const removeMember = (idx) => {
    if (effectiveMembers.length > 1) {
      setMembers((prev) => (prev ?? effectiveMembers).filter((_, i) => i !== idx));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccessMsg('');
    try {
      const payload = {
        targetCity,
        visitDate,
        preferredGhatCode: preferredGhatCode || null,
        arrivalMode,
        vehicleNumber: vehicleNumber.trim() || null,
        emergencyContactName,
        emergencyContactPhone,
        members: effectiveMembers.map((m) => ({
          fullName: m.fullName,
          age: Number(m.age),
          gender: m.gender,
          idProofLast4: m.idProofLast4.trim() || null
        }))
      };
      const created = await passApi.createPass(payload);
      setPasses((prev) => [created, ...prev]);
      setSuccessMsg(`${t.passCodeLabel}: ${created.passCode}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (passCode) => {
    setSubmitting(true);
    setError('');
    try {
      const updated = await passApi.cancelPass(passCode);
      setPasses((prev) => prev.map((p) => (p.passCode === passCode ? updated : p)));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="state-box">{t.loading}</div>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="state-box">
            <h2>{t.passPageTitle}</h2>
            <p>{t.passLoginPrompt}</p>
            <Link to="/auth" className="btn btn-saffron">{t.goToLogin}</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.passPageTitle}</h1>
          <p>{t.passPageDesc}</p>
        </div>

        <div className="card" style={{ marginBottom: 28 }}>
          <h2 style={{ margin: 0, color: 'var(--maroon)' }}>{t.createPassTitle}</h2>
          {error && <div className="alert-error">{error}</div>}
          {successMsg && <div className="alert-success">{successMsg}</div>}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="pass-city">{t.targetCity}</label>
                <select id="pass-city" value={targetCity} onChange={(e) => setTargetCity(e.target.value)}>
                  <option value="NASHIK">{t.nashik}</option>
                  <option value="TRIMBAKESHWAR">{t.trimbakeshwar}</option>
                  <option value="BOTH">{t.both}</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="pass-date">{t.visitDate}</label>
                <input
                  id="pass-date"
                  type="date"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="pass-ghat">{t.preferredGhat}</label>
                <select
                  id="pass-ghat"
                  value={preferredGhatCode}
                  onChange={(e) => setPreferredGhatCode(e.target.value)}
                >
                  <option value="">-- {t.all} --</option>
                  {ghats.map((g) => (
                    <option key={g.code} value={g.code}>
                      {pickLocalized(g.name, lang)} ({g.city})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="pass-arrival">{t.arrivalMode}</label>
                <select id="pass-arrival" value={arrivalMode} onChange={(e) => setArrivalMode(e.target.value)}>
                  <option value="TRAIN">Train</option>
                  <option value="BUS">Bus</option>
                  <option value="PRIVATE_VEHICLE">Private Vehicle</option>
                  <option value="WALKING">Walking</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="pass-vehicle">{t.vehicleNumber}</label>
                <input
                  id="pass-vehicle"
                  type="text"
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value)}
                  placeholder="MH-15-XX-0000"
                />
              </div>

              <div className="form-field">
                <label htmlFor="pass-ec-name">{t.emergencyContactName}</label>
                <input
                  id="pass-ec-name"
                  type="text"
                  required
                  value={emergencyContactName}
                  onChange={(e) => setEmergencyContactName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="pass-ec-phone">{t.emergencyContactPhone}</label>
                <input
                  id="pass-ec-phone"
                  type="tel"
                  required
                  pattern="[0-9]{10,15}"
                  value={emergencyContactPhone}
                  onChange={(e) => setEmergencyContactPhone(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <h3 style={{ margin: 0, color: 'var(--maroon)' }}>
                {t.groupMembersTitle} ({effectiveMembers.length})
              </h3>
              <button type="button" className="btn btn-secondary" onClick={addMember}>
                {t.addMember}
              </button>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {effectiveMembers.map((member, idx) => (
                <div key={idx} className="member-row">
                  <div className="form-field">
                    <label>{t.memberName}</label>
                    <input
                      type="text"
                      required
                      value={member.fullName}
                      onChange={(e) => updateMember(idx, 'fullName', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>{t.memberAge}</label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={120}
                      value={member.age}
                      onChange={(e) => updateMember(idx, 'age', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>{t.memberGender}</label>
                    <select
                      value={member.gender}
                      onChange={(e) => updateMember(idx, 'gender', e.target.value)}
                    >
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>{t.memberIdLast4}</label>
                    <input
                      type="text"
                      maxLength={10}
                      value={member.idProofLast4}
                      onChange={(e) => updateMember(idx, 'idProofLast4', e.target.value)}
                      placeholder="1234"
                    />
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    disabled={effectiveMembers.length === 1}
                    onClick={() => removeMember(idx)}
                  >
                    {t.removeMember}
                  </button>
                </div>
              ))}
            </div>

            <button type="submit" className="btn btn-saffron" disabled={submitting}>
              {t.issuePassBtn}
            </button>
          </form>
        </div>

        <div className="section-header">
          <h2>{t.myPassesTitle}</h2>
        </div>

        {loadingPasses && <div className="state-box">{t.loading}</div>}
        {!loadingPasses && passes.length === 0 && <div className="state-box">{t.noPassesYet}</div>}
        {!loadingPasses && passes.length > 0 && (
          <div style={{ display: 'grid', gap: 18 }}>
            {passes.map((pass) => (
              <PassCard
                key={pass.passCode}
                pass={pass}
                onCancel={handleCancel}
                actionsDisabled={submitting}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
