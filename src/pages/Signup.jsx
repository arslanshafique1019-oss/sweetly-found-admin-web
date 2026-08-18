import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CakeSlice, Eye, EyeOff, Check, ShieldCheck, ChefHat, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agree: false,
};

function passwordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0-4
}

export default function Signup() {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const strength = passwordStrength(form.password);
  const strengthLabel = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['bg-border-strong', 'bg-danger', 'bg-warning', 'bg-info', 'bg-success'][strength];

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!form.agree) {
      next.agree = 'You must accept the terms to continue.';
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
      await signup({ fullName: form.fullName, email: form.email, password: form.password });
      navigate('/', { replace: true });
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Admin Console"
      title="Set up your admin account"
      subtitle="Create an account to manage bakers, orders, payouts and moderation for Sweetly Found."
      features={[
        { icon: ChefHat, text: 'Approve and manage baker storefronts' },
        { icon: Wallet, text: 'Track payments and payouts in one place' },
        { icon: ShieldCheck, text: 'Moderate listings and keep the marketplace safe' },
      ]}
    >
      <div className="mb-8">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white lg:hidden">
          <CakeSlice size={20} strokeWidth={2} />
        </div>
        <h1 className="font-display text-[28px] font-semibold leading-tight text-ink sm:text-[32px]">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:text-primary-dark">
            Log in instead
          </Link>
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Ava Reyes"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-[15px] text-ink placeholder:text-ink-faint outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${
              errors.fullName ? 'border-danger' : 'border-border-strong'
            }`}
          />
          {errors.fullName && <p className="mt-1.5 text-xs text-danger">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
            Work email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@sweetlyfound.com"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-[15px] text-ink placeholder:text-ink-faint outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${
              errors.email ? 'border-danger' : 'border-border-strong'
            }`}
          />
          {errors.email && <p className="mt-1.5 text-xs text-danger">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-ink">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Create a password"
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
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
          {form.password && (
            <div className="mt-2">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`h-1 flex-1 rounded-full ${i < strength ? strengthColor : 'bg-border'}`}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-ink-faint">{strengthLabel} · use 8+ characters with a number and symbol</p>
            </div>
          )}
          {errors.password && <p className="mt-1.5 text-xs text-danger">{errors.password}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-ink">
            Confirm password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirm ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={(e) => update('confirmPassword', e.target.value)}
              className={`w-full rounded-xl border bg-white px-4 py-2.5 pr-11 text-[15px] text-ink placeholder:text-ink-faint outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 ${
                errors.confirmPassword ? 'border-danger' : 'border-border-strong'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink-muted"
              aria-label={showConfirm ? 'Hide password' : 'Show password'}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {form.confirmPassword && form.confirmPassword === form.password && (
              <Check size={18} className="pointer-events-none absolute right-11 top-1/2 -translate-y-1/2 text-success" />
            )}
          </div>
          {errors.confirmPassword && <p className="mt-1.5 text-xs text-danger">{errors.confirmPassword}</p>}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-ink-muted">
            <input
              type="checkbox"
              checked={form.agree}
              onChange={(e) => update('agree', e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong text-primary accent-[#7a0d3d] focus:ring-primary/30"
            />
            <span>
              I agree to the{' '}
              <span className="font-medium text-ink">Terms of Service</span> and{' '}
              <span className="font-medium text-ink">Privacy Policy</span> for the Sweetly Found admin console.
            </span>
          </label>
          {errors.agree && <p className="mt-1.5 text-xs text-danger">{errors.agree}</p>}
        </div>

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
              Creating account…
            </>
          ) : (
            'Create account'
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
