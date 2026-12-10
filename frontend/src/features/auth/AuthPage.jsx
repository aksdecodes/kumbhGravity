import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';

const DEMO_ACCOUNTS = [
  { role: 'ADMIN', identifier: 'admin@kumbhsupport.in', password: 'KumbhAdmin@2027' },
  { role: 'STAFF_POLICE', identifier: 'police.nsk@kumbhsupport.in', password: 'KumbhStaff@2027' },
  { role: 'STAFF_MEDICAL', identifier: 'medical.trm@kumbhsupport.in', password: 'KumbhStaff@2027' },
  { role: 'STAFF_TRANSPORT', identifier: 'transport@kumbhsupport.in', password: 'KumbhStaff@2027' },
  { role: 'PILGRIM', identifier: '9876543210', password: 'Pilgrim@2027' }
];

export default function AuthPage() {
  const { t } = useLanguage();
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const user = await login(identifier, password);
      navigate(user.role === 'PILGRIM' ? '/pass' : '/verify-pass');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await register({ fullName, mobileNumber, email: email.trim() || null, password });
      navigate('/pass');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (acc) => {
    setMode('login');
    setIdentifier(acc.identifier);
    setPassword(acc.password);
    setError('');
  };

  return (
    <section className="page-section">
      <div className="container auth-wrapper">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <h1>{t.authTitle}</h1>
          <p>{t.authSubtitle}</p>
        </div>

        <div className="card">
          <div className="tabs">
            <button
              type="button"
              className={`tab-btn${mode === 'login' ? ' active' : ''}`}
              onClick={() => { setMode('login'); setError(''); }}
            >
              {t.tabLogin}
            </button>
            <button
              type="button"
              className={`tab-btn${mode === 'register' ? ' active' : ''}`}
              onClick={() => { setMode('register'); setError(''); }}
            >
              {t.tabRegister}
            </button>
          </div>

          {error && <div className="alert-error">{error}</div>}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} style={{ display: 'grid', gap: 14 }}>
              <div className="form-field">
                <label htmlFor="login-identifier">{t.identifierLabel}</label>
                <input
                  id="login-identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={t.identifierPlaceholder}
                />
              </div>

              <div className="form-field">
                <label htmlFor="login-password">{t.passwordLabel}</label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-saffron" disabled={submitting}>
                {t.submitLogin}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} style={{ display: 'grid', gap: 14 }}>
              <div className="form-field">
                <label htmlFor="reg-name">{t.fullNameLabel}</label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="reg-mobile">{t.mobileLabel}</label>
                <input
                  id="reg-mobile"
                  type="tel"
                  required
                  pattern="[0-9]{10,15}"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="reg-email">{t.emailOptionalLabel}</label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="reg-password">{t.passwordLabel}</label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-saffron" disabled={submitting}>
                {t.submitRegister}
              </button>
            </form>
          )}
        </div>

        {!import.meta.env.PROD && (
          <div className="card" style={{ marginTop: 20 }}>
            <strong style={{ color: 'var(--maroon)' }}>{t.demoAccountsTitle}</strong>
            <div style={{ display: 'grid', gap: 8 }}>
              {DEMO_ACCOUNTS.map((acc) => (
                <div
                  key={acc.role}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                    fontSize: '0.84rem'
                  }}
                >
                  <span>
                    <span className="badge badge-city">{acc.role}</span> {acc.identifier}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                    onClick={() => fillDemo(acc)}
                  >
                    Use
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
