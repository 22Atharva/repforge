import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { Mail, Lock, User, AlertCircle, Eye, EyeOff, Dumbbell, ArrowRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.34, 1.56, 0.64, 1] },
  },
};

const formVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
  },
};

export default function Register() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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
      setSuccess(true);
      setTimeout(() => navigate('/'), 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden"
      style={{ backgroundColor: 'var(--color-bg)' }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="absolute inset-0 -z-10 overflow-hidden"
        style={{ opacity: 0.04 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'linear-gradient(135deg, var(--color-accent), transparent)' }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'linear-gradient(135deg, var(--color-accent), transparent)' }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
        />
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: '4px',
              height: '4px',
              background: 'var(--color-accent)',
              left: `${10 + i * 10}%`,
              top: `${15 + i * 8}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              y: [0, -100, -200],
              x: [0, 20, -20],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>

      <motion.div
        className="relative w-full max-w-[440px]"
        initial={{ opacity: 0, scale: 0.92, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.1 }}
      >
        {/* Header */}
        <motion.div className="text-center mb-8" variants={itemVariants} custom={0}>
          <motion.div
            className="relative inline-flex items-center justify-center mb-6 mx-auto"
            style={{
              width: '5.5rem',
              height: '5.5rem',
              borderRadius: '1.75rem',
              background: 'linear-gradient(135deg, var(--color-accent), #c49638)',
              boxShadow: 'var(--shadow-xl), 0 0 60px rgba(212, 168, 67, 0.3)',
            }}
            whileHover={{ scale: 1.03, rotate: 4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <Dumbbell className="h-10 w-10" style={{ color: 'var(--color-bg)' }} />
          </motion.div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="flex items-center justify-center gap-3 mb-4 p-4 rounded-xl"
                  style={{ background: 'rgba(34, 197, 94, 0.12)', border: '1px solid rgba(34, 197, 94, 0.2)' }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  <CheckCircle className="h-6 w-6 text-success flex-shrink-0" />
                  <span className="text-success font-medium">Account created! Redirecting...</span>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="title"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
              >
                <h1
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 5vw, 2.75rem)',
                    fontWeight: 300,
                    lineHeight: 1.2,
                    letterSpacing: '-0.03em',
                    color: 'var(--color-text)',
                    marginTop: 'var(--spacing-md)',
                  }}
                >
                  Create your account
                </h1>
                <p className="text-text-muted" style={{ fontSize: '1.0625rem', marginTop: 'var(--spacing-sm)', maxWidth: '40ch', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>
                  Start tracking your strength journey
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Card */}
        <AnimatePresence mode="wait">
          {!success && (
            <motion.div
              key="form"
              className="card-elevated p-6 sm:p-8"
              variants={formVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="space-y-6"
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
                initial="hidden"
                animate="visible"
              >
                <AnimatePresence>
                  {error && (
                    <motion.div
                      key="error"
                      className="flex items-start gap-3 p-4 rounded-xl"
                      style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.2)' }}
                      initial={{ opacity: 0, y: -10, x: -20 }}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.4, type: 'spring', stiffness: 400, damping: 17 }}
                    >
                      <motion.div
                        className="flex-shrink-0 p-2 rounded-lg mt-0.5"
                        style={{ background: 'rgba(239, 68, 68, 0.18)' }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                      >
                        <AlertCircle className="h-5 w-5 text-error" />
                      </motion.div>
                      <motion.p className="text-error text-sm font-medium flex-1 leading-relaxed">
                        {error}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  {/* Name Field */}
                  <motion.div variants={itemVariants} custom={0}>
                    <label htmlFor="name" className="label">Full Name</label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim transition-colors group-has-[:focus]:text-accent pointer-events-none"
                        style={{ zIndex: 10 }}
                      >
                        <User className="h-5 w-5" />
                      </div>
                      <input
                        {...register('name')}
                        id="name"
                        type="text"
                        autoComplete="name"
                        className="input pl-12 pr-4 py-3.5"
                        placeholder="John Doe"
                        disabled={loading}
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p
                          key="name-error"
                          id="name-error"
                          className="text-error text-sm flex items-center gap-1 mt-2"
                          role="alert"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                        >
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.name.message}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Email Field */}
                  <motion.div variants={itemVariants} custom={1}>
                    <label htmlFor="email" className="label">Email Address</label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim transition-colors group-has-[:focus]:text-accent pointer-events-none"
                        style={{ zIndex: 10 }}
                      >
                        <Mail className="h-5 w-5" />
                      </div>
                      <input
                        {...register('email')}
                        id="email"
                        type="email"
                        autoComplete="email"
                        className="input pl-12 pr-4 py-3.5"
                        placeholder="you@example.com"
                        disabled={loading}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          key="email-error"
                          id="email-error"
                          className="text-error text-sm flex items-center gap-1 mt-2"
                          role="alert"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                        >
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email.message}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Password Field */}
                  <motion.div variants={itemVariants} custom={2}>
                    <label htmlFor="password" className="label">Password</label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim transition-colors group-has-[:focus]:text-accent pointer-events-none"
                        style={{ zIndex: 10 }}
                      >
                        <Lock className="h-5 w-5" />
                      </div>
                      <input
                        {...register('password')}
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        className="input pl-12 pr-14 py-3.5"
                        placeholder="••••••••"
                        disabled={loading}
                        aria-invalid={errors.password ? 'true' : 'false'}
                        aria-describedby={errors.password ? 'password-error' : undefined}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-dim hover:text-text transition-colors p-1.5"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    <AnimatePresence>
                      {errors.password && (
                        <motion.p
                          key="password-error"
                          id="password-error"
                          className="text-error text-sm flex items-center gap-1 mt-2"
                          role="alert"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                        >
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.password.message}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Confirm Password Field */}
                  <motion.div variants={itemVariants} custom={3}>
                    <label htmlFor="confirmPassword" className="label">Confirm Password</label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim transition-colors group-has-[:focus]:text-accent pointer-events-none"
                        style={{ zIndex: 10 }}
                      >
                        <Lock className="h-5 w-5" />
                      </div>
                      <input
                        {...register('confirmPassword')}
                        id="confirmPassword"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        className="input pl-12 pr-4 py-3.5"
                        placeholder="••••••••"
                        disabled={loading}
                        aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                        aria-describedby={errors.confirmPassword ? 'confirm-error' : undefined}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.confirmPassword && (
                        <motion.p
                          key="confirm-error"
                          id="confirm-error"
                          className="text-error text-sm flex items-center gap-1 mt-2"
                          role="alert"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                        >
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.confirmPassword.message}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full group relative"
                    whileHover={{ scale: [1, 1.01, 1], y: [0, -2, 0] }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    style={{ minHeight: '56px', fontSize: '1rem', overflow: 'visible' }}
                    variants={itemVariants}
                    custom={4}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <motion.span
                            className="animate-spin"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                          </motion.span>
                          <span>Creating account...</span>
                        </>
                      ) : (
                        <>
                          <span>Create account</span>
                          <motion.span
                            className="relative inline-flex"
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            <ArrowRight className="h-5 w-5" />
                          </motion.span>
                        </>
                      )}
                    </span>
                    <motion.div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.15), transparent)' }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.1, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                    />
                  </motion.button>

                  {/* Divider */}
                  <motion.div variants={itemVariants} custom={5} className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="bg-bg-elevated px-4 text-text-dim">Or continue with</span>
                    </div>
                  </motion.div>

                  {/* Social Login */}
                  <motion.div variants={itemVariants} custom={6} className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      className="btn btn-secondary flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      <span>Google</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.175 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.37 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.28-1.56 3.285-1.23 3.285-1.23.66 1.65.24 2.88.12 3.18.765.855 1.23 1.92 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81.75.81 1.5 0 1.08-.015 1.95-.015 2.205 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0 6.63-5.37 12-12 12z"/>
                      </svg>
                      <span>GitHub</span>
                    </button>
                  </motion.div>

                  {/* Sign In Link */}
                  <motion.p variants={itemVariants} custom={7} className="text-center text-text-muted text-sm">
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      className="font-medium text-accent hover:text-accent-hover transition-colors relative"
                    >
                      Sign in
                      <motion.span
                        className="absolute bottom-0 left-0 right-0 h-0.5"
                        style={{ background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-hover))' }}
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                      />
                    </Link>
                  </motion.p>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}