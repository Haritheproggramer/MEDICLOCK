import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Login = () => {
  const { login, signup, skipLogin } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError(t('login.error'));
      return;
    }

    try {
      if (isSignup) {
        signup(form.email, form.password, form.name);
      } else {
        login(form.email, form.password);
      }
      navigate('/');
    } catch (err) {
      setError(err.message || t('login.authFailed'));
    }
  };

  const handleGuest = () => {
    skipLogin();
    navigate('/');
  };

  return (
    <div className="login-page" id="login-page">
      <div className="login-card">
        <div className="login-logo">
          <img src="/pill.svg" alt="MEDICLOCK" />
          <h1>
            MEDI<span className="highlight">CLOCK</span>
          </h1>
          <p className="tagline">{t('login.tagline')}</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && (
            <div className="login-error" role="alert" aria-live="polite">
              {error}
            </div>
          )}

          {isSignup && (
            <div className="form-group">
              <label htmlFor="input-name">{t('login.fullName')}</label>
              <input
                type="text"
                placeholder={t('login.namePlaceholder')}
                value={form.name}
                onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                id="input-name"
                autoComplete="name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="input-email">{t('login.email')}</label>
            <input
              type="email"
              placeholder={t('login.emailPlaceholder')}
              value={form.email}
              onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
              id="input-email"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-password">{t('login.password')}</label>
            <input
              type="password"
              placeholder={t('login.passwordPlaceholder')}
              value={form.password}
              onChange={e => setForm(prev => ({ ...prev, password: e.target.value }))}
              id="input-password"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" id="btn-login">
            {isSignup ? t('login.createAccount') : t('login.signIn')}
          </button>

          <div className="login-divider">or</div>

          <button
            type="button"
            className="btn btn-secondary btn-full"
            onClick={handleGuest}
            id="btn-guest"
          >
            {t('login.continueGuest')}
          </button>

          <p className="login-switch">
            {isSignup ? t('login.alreadyHaveAccount') : t('login.noAccount')}{' '}
            <button
              type="button"
              className="btn-link"
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? t('login.signIn') : t('login.signUp')}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
