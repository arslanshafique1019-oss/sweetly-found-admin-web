import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CakeSlice, Eye, EyeOff, LayoutGrid, ShieldAlert, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, hasAccount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || '/';

  function validate() {
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!password) {
      next.password = 'Enter your password.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login({ email, password, remember });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Admin Console"
      title="Everything the marketplace needs, in one dashboard"
      subtitle="Log in to review bakers, manage orders, and keep Sweetly Found running smoothly."
      features={[
        { icon: LayoutGrid, text: 'A live overview of marketplace activity' },
        { icon: ShieldAlert, text: 'Moderation queue for listings and reports' },
        { icon: Wallet, text: 'Payments and payout tracking, always current' },
      ]}
    >
      <div className="mb-8">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white lg:hidden">
          <CakeSlice size={20} strokeWidth={2} />
        </div>
        <h1 className="font-display text-[28px] font-semibold leading-tight text-ink sm:text-[32px]">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          {hasAccount() ? (
            <>
              New to the admin console?{' '}
              <Link to="/signup" className="font-medium text-primary hover:text-primary-dark">
                Create an account
              </Link>
            </>
          ) : (
            <>
              No account yet.{' '}
              <Link to="/signup" className="font-medium text-primary hover:text-primary-dark">
                Sign up to get started
              </Link>
            </>
          )}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@sweetlyfound.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
            }}
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-[15px] text-ink placeholder:text-ink-faint outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${
              errors.email ? 'border-danger' : 'border-border-strong'
            }`}
          />
          {errors.email && <p className="mt-1.5 text-xs text-danger">{errors.email}</p>}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="block text-sm font-medium text-ink">
              Password
            </label>
            <button
              type="button"
              onClick={() =>
                setSubmitError(
                  'Password resets are not available in this demo yet — please contact your platform owner.'
                )
              }
              className="text-xs font-medium text-primary hover:text-primary-dark"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((er) => ({ ...er, password: undefined }));
              }}
              className={`w-full rounded-xl border bg-white px-4 py-2.5 pr-11 text-[15px] text-ink placeholder:text-ink-faint outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${
                errors.password ? 'border-danger' : 'border-border-strong'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink-muted"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="mt-1.5 text-xs text-danger">{errors.password}</p>}
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-muted">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-border-strong text-primary accent-[#7a0d3d] focus:ring-primary/30"
          />
          Keep me signed in on this device
        </label>

        {submitError && (
          <div className="rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-[15px] font-semibold text-white shadow-[0_4px_16px_rgba(122,13,61,0.25)] transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Logging in…
            </>
          ) : (
            'Log in'
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
