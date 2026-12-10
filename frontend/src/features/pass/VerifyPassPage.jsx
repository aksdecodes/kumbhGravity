import { useState } from 'react';
import { passApi } from '../../services/apiClient';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import PassCard from './PassCard';

export default function VerifyPassPage() {
  const { user, isStaffOrAdmin } = useAuth();
  const { t } = useLanguage();

  const [passCode, setPassCode] = useState('');
  const [passData, setPassData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!user || !isStaffOrAdmin) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="state-box">
            <h2>{t.verifyTitle}</h2>
            <p>{t.accessDeniedMsg}</p>
          </div>
        </div>
      </section>
    );
  }

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!passCode.trim()) return;
    setLoading(true);
    setError('');
    setPassData(null);
    try {
      const data = await passApi.lookupPass(passCode.trim());
      setPassData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (code) => {
    setLoading(true);
    setError('');
    try {
      const updated = await passApi.verifyPass(code);
      setPassData(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <h1>{t.verifyTitle}</h1>
          <p>{t.verifyDesc}</p>
        </div>

        <form onSubmit={handleLookup} className="filter-bar">
          <div className="filter-group" style={{ flex: 1 }}>
            <label htmlFor="verify-code">{t.passCodeLabel}</label>
            <input
              id="verify-code"
              type="text"
              value={passCode}
              onChange={(e) => setPassCode(e.target.value)}
              placeholder={t.verifyPlaceholder}
            />
          </div>
          <button type="submit" className="btn btn-saffron" disabled={loading} style={{ marginTop: 16 }}>
            {t.lookupBtn}
          </button>
        </form>

        {error && <div className="alert-error" style={{ marginBottom: 16 }}>{error}</div>}
        {passData && (
          <PassCard pass={passData} onVerify={handleVerify} actionsDisabled={loading} />
        )}
      </div>
    </section>
  );
}
