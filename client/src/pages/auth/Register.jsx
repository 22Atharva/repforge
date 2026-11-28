import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { Mail, Lock, User, AlertCircle, Eye, EyeOff, Dumbbell, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default function Register() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async data => {
    setError('');
    setLoading(true);
    try {
      await registerUser(data.name, data.email, data.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--color-bg)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="absolute inset-0 -z-10 overflow-hidden"
        style={{ opacity: 0.03 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'linear-gradient(135deg, var(--color-accent), transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'linear-gradient(135deg, var(--color-accent), transparent)' }} />
      </motion.div>

      <motion.div
        className="relative w-full max-w-md"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="text-center mb-8">
          <div
            className="relative inline-flex items-center justify-center mb-6 mx-auto"
            style={{
              width: '5rem',
              height: '5rem',
              borderRadius: '1.5rem',
              background: 'linear-gradient(135deg, var(--color-accent), #c49638)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <Dumbbell className="h-8 w-8" style={{ color: 'var(--color-bg)' }} />
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 2.75rem)',
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            color: 'var(--color-text)',
            marginTop: 'var(--spacing-md)',
          }}>
            Create your account
          </h1>
          <p className="text-text-muted" style={{ fontSize: '1.0625rem', marginTop: 'var(--spacing-sm)', maxWidth: '35ch', marginLeft: 'auto', marginRight: 'auto' }}>
            Start tracking your strength journey
          </p>
        </div>

        <div className="card-elevated p-6 lg:p-8">
          <div className="space-y-5">
            {error && (
              <div
                className="flex items-center gap-3 p-4 rounded-xl"
                style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.2)' }}
              >
                <div className="flex-shrink-0 p-2 rounded-lg" style={{ background: 'rgba(239, 68, 68, 0.18)' }}>
                  <AlertCircle className="h-5 w-5 text-error" />
                </div>
                <p className="text-error text-sm font-medium flex-1">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div>
                <label htmlFor="name" className="label">Name</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    {...register('name')}
                    id="name"
                    type="text"
                    autoComplete="name"
                    className="input pl-12"
                    placeholder="John Doe"
                    disabled={loading}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                </div>
                {errors.name && (
                  <p id="name-error" className="text-error text-sm flex items-center gap-1 mt-1.5" role="alert">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="label">Email</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    {...register('email')}
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="input pl-12"
                    placeholder="you@example.com"
                    disabled={loading}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                </div>
                {errors.email && (
                  <p id="email-error" className="text-error text-sm flex items-center gap-1 mt-1.5" role="alert">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="label">Password</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    {...register('password')}
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    className="input pl-12 pr-12"
                    placeholder="••••••••"
                    disabled={loading}
                    aria-invalid={errors.password ? 'true' : 'false'}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-dim hover:text-text transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p id="password-error" className="text-error text-sm flex items-center gap-1 mt-1.5" role="alert">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="label">Confirm Password</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    {...register('confirmPassword')}
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    className="input pl-12 pr-4"
                    placeholder="••••••••"
                    disabled={loading}
                    aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                    aria-describedby={errors.confirmPassword ? 'confirm-error' : undefined}
                  />
                </div>
                {errors.confirmPassword && (
                  <p id="confirm-error" className="text-error text-sm flex items-center gap-1 mt-1.5" role="alert">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full group"
              >
                {loading ? (
                  <>
                    <span className="animate-spin mr-2">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    </span>
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create account</span>
                    <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-text-muted text-sm" style={{ marginTop: 'var(--spacing-md)' }}>
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-medium text-accent hover:text-accent-hover transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}