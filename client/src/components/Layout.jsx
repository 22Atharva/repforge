import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/hooks/useAuth';
import {
  Dumbbell,
  BookOpen,
  ClipboardList,
  Activity,
  History,
  User,
  LogOut,
  Menu,
  X,
  Utensils,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { path: '/', label: 'Dashboard', icon: Activity },
  { path: '/exercises', label: 'Exercises', icon: BookOpen },
  { path: '/planner', label: 'Planner', icon: ClipboardList },
  { path: '/nutrition', label: 'Nutrition', icon: Utensils },
  { path: '/history', label: 'History', icon: History },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function Layout() {
  const { user, logout, loading } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="relative w-12 h-12 animate-spin" style={{ border: '2px solid transparent', borderTopColor: 'var(--color-accent)', borderRadius: '50%' }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen dark" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Mobile Menu Overlay - Fixed position outside header */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileMenuOpen(false)}
            style={{ background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(8px)' }}
          >
            <motion.div
              className="absolute right-0 top-0 h-full w-full max-w-sm"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30, duration: 0.4 }}
              style={{ background: 'var(--color-bg-elevated)', boxShadow: 'var(--shadow-xl)' }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-medium text-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>Menu</h3>
                <motion.button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl text-text-dim hover:text-text hover:bg-bg-card transition-colors"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </motion.button>
              </div>
              <nav className="py-4 px-4 space-y-2" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => `
                      flex items-center gap-4 px-4 py-4 rounded-xl text-base font-medium transition-colors
                      ${isActive
                        ? 'text-accent bg-accent-light'
                        : 'text-text-muted hover:text-text hover:bg-bg-card'
                      }
                    `}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ textDecoration: 'none' }}
                  >
                    <span className="flex items-center justify-center" style={{ width: '1.5rem', height: '1.5rem' }}>
                      <item.icon className="h-6 w-6" style={{ color: 'inherit' }} />
                    </span>
                    <span>{item.label}</span>
                  </NavLink>
                ))}
                <div className="pt-4 border-t border-border space-y-3">
                  {user ? (
                    <button
                      onClick={() => { logout(); setMobileMenuOpen(false); }}
                      className="w-full flex items-center justify-center gap-3 px-4 py-4 rounded-xl font-medium text-error hover:bg-error/10 transition-colors"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Logout</span>
                    </button>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <NavLink
                        to="/login"
                        className="w-full px-4 py-3.5 rounded-xl font-medium text-text-muted hover:text-text hover:bg-bg-card transition-colors text-center"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Login
                      </NavLink>
                      <NavLink
                        to="/register"
                        className="btn btn-primary w-full py-3.5 rounded-xl text-center"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Get Started
                      </NavLink>
                    </div>
                  )}
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className="sticky top-0 z-50 w-full"
        style={{
          backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
          borderBottomColor: scrolled ? 'var(--color-border)' : 'transparent',
          backdropFilter: 'blur(20px)',
        }}
      >
        <nav className="container" aria-label="Main navigation" style={{ height: '4.5rem' }}>
          <div className="flex h-full items-center justify-between">
            <NavLink
              to="/"
              className="flex items-center gap-3"
              aria-label="RepForge Home"
              style={{ textDecoration: 'none' }}
            >
              <motion.div
                className="relative p-2 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, var(--color-accent), #c49638)',
                  boxShadow: 'var(--shadow-md)',
                }}
                whileHover={{ scale: 1.05, rotate: 3 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Dumbbell className="h-6 w-6" style={{ color: 'var(--color-bg)' }} />
              </motion.div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-text)',
                }}
              >
                RepForge
              </span>
            </NavLink>

            <div className="hidden md:flex md:items-center md:gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative flex items-center gap-2 px-4 py-2.5 rounded-xl
                    text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-accent bg-accent-light'
                        : 'text-text-muted hover:text-text hover:bg-bg-card'
                    }`
                  }
                  style={{ textDecoration: 'none' }}
                >
                  <motion.span
                    className="flex items-center justify-center"
                    style={{ width: '1.25rem', height: '1.25rem' }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <item.icon className="h-5 w-5" style={{ color: 'inherit' }} />
                  </motion.span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="hidden md:flex md:items-center md:gap-3">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="hidden sm:block px-4 py-2 text-sm font-medium text-text-muted">
                    {user.name}
                  </div>
                  <motion.button
                    onClick={logout}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-text-muted hover:text-error hover:bg-error/10 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </motion.button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <NavLink
                    to="/login"
                    className="px-4 py-2.5 rounded-xl font-medium text-text-muted hover:text-text hover:bg-bg-card transition-colors"
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="btn btn-primary btn-sm"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Get Started
                  </NavLink>
                </div>
              )}
            </div>

            <motion.button
              className="md:hidden p-2.5 rounded-xl bg-bg-card border border-border hover:bg-bg-card-hover hover:border-border-light transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? (
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 90 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  <X className="h-6 w-6 text-text" />
                </motion.div>
              ) : (
                <Menu className="h-6 w-6 text-text" />
              )}
            </motion.button>
          </div>
        </nav>
      </header>

      <main className="container" id="main-content" style={{ paddingTop: '2.5rem', paddingBottom: '4.5rem' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-border py-8" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-text-muted text-sm">
              <Dumbbell className="h-4 w-4 text-accent" />
              <span style={{ fontFamily: 'var(--font-display)' }}>RepForge</span>
            </div>
            <p className="text-text-dim text-sm">Built with intention. Train with purpose.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}