import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Home, ClipboardList, Compass, Gamepad2, Target, BarChart3, LogOut, UserCircle, Menu, X } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/profile', label: 'Profile', icon: ClipboardList },
  { path: '/careers', label: 'Careers', icon: Compass },
  { path: '/simulator', label: 'Simulator', icon: Gamepad2 },
  { path: '/goals', label: 'Goals', icon: Target },
  { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav
      style={styles.nav}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>FuturePath</Link>
        <div style={styles.links}>
          {navLinks.map((link, i) => {
            const IconComp = link.icon;
            return (
            <motion.div
              key={link.path}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.35 }}
              onMouseEnter={() => setHoveredPath(link.path)}
              onMouseLeave={() => setHoveredPath(null)}
              style={{ position: 'relative' }}
            >
              <Link
                to={link.path}
                style={{
                  ...styles.link,
                  ...(location.pathname === link.path ? styles.activeLink : {}),
                }}
              >
                <motion.span
                  style={styles.linkIcon}
                  animate={location.pathname === link.path ? {
                    scale: [1, 1.2, 1],
                  } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <IconComp size={15} />
                </motion.span>
                <span style={styles.linkLabel}>{link.label}</span>
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="nav-indicator"
                    style={styles.indicator}
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  />
                )}
                {hoveredPath === link.path && location.pathname !== link.path && (
                  <motion.div
                    style={styles.hoverBg}
                    layoutId="nav-hover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  />
                )}
              </Link>
            </motion.div>
            );
          })}
        </div>

        <div style={styles.rightSection}>
          {user && (
            <>
              <Link to="/user-profile" style={styles.userBtn}>
                <UserCircle size={18} />
                <span style={styles.userName}>{user.name?.split(' ')[0]}</span>
              </Link>
              <button style={styles.logoutBtn} onClick={handleLogout}>
                <LogOut size={16} />
              </button>
            </>
          )}
        </div>

        <button style={styles.hamburger} onClick={() => setMobileOpen(!mobileOpen)}>
          <motion.span
            animate={{ rotate: mobileOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={styles.mobileMenu}
          >
            {navLinks.map((link, i) => {
              const IconComp = link.icon;
              return (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.2 }}
              >
                <Link
                  to={link.path}
                  style={{
                    ...styles.mobileLink,
                    ...(location.pathname === link.path ? styles.activeMobileLink : {}),
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  <IconComp size={16} />
                  {link.label}
                </Link>
              </motion.div>
              );
            })}
            {user && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.2 }}
              >
                <button
                  style={{ ...styles.mobileLink, background: 'rgba(212, 93, 93, 0.08)', color: '#d45d5d', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
                  onClick={() => { setMobileOpen(false); handleLogout(); }}
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: 'rgba(36, 36, 35, 0.85)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid #3d3f3d',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    height: '54px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.05rem',
    fontWeight: 700,
    color: '#e8eddf',
    textDecoration: 'none',
    letterSpacing: '-0.02em',
    background: 'linear-gradient(135deg, #f5cb5c, #d4a83d)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  links: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
  },
  link: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    padding: '7px 14px',
    borderRadius: '8px',
    fontSize: '0.84rem',
    fontWeight: 450,
    color: '#9aa39d',
    textDecoration: 'none',
    transition: 'color 0.15s',
  },
  activeLink: {
    color: '#e8eddf',
  },
  linkIcon: {
    fontSize: '0.95rem',
    display: 'inline-block',
  },
  linkLabel: {
    position: 'relative',
    zIndex: 1,
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: '10%',
    right: '10%',
    height: '2px',
    borderRadius: '1px',
    background: 'linear-gradient(90deg, #f5cb5c, #d4a83d)',
  },
  hoverBg: {
    position: 'absolute',
    inset: 0,
    borderRadius: '8px',
    background: 'rgba(245, 203, 92, 0.06)',
    zIndex: 0,
  },
  hamburger: {
    display: 'none',
    background: 'none',
    border: '1px solid #3d3f3d',
    borderRadius: '6px',
    padding: '6px 10px',
    color: '#e8eddf',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    padding: '4px 16px 16px',
    background: 'rgba(36, 36, 35, 0.97)',
    borderBottom: '1px solid #3d3f3d',
    overflow: 'hidden',
  },
  mobileLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 12px',
    borderRadius: '8px',
    fontSize: '0.9rem',
    color: '#cfdbd5',
    textDecoration: 'none',
    transition: 'background 0.15s',
  },
  activeMobileLink: {
    color: '#e8eddf',
    background: 'rgba(245, 203, 92, 0.08)',
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  userBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '8px',
    color: '#cfdbd5',
    textDecoration: 'none',
    fontSize: '0.82rem',
    fontWeight: 500,
    transition: 'color 0.15s, background 0.15s',
    background: 'rgba(61, 63, 61, 0.4)',
    border: '1px solid #3d3f3d',
  },
  userName: {
    maxWidth: '80px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px 8px',
    borderRadius: '8px',
    background: 'rgba(212, 93, 93, 0.06)',
    border: '1px solid rgba(212, 93, 93, 0.15)',
    color: '#d45d5d',
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
};

/* Responsive: inject a style tag for media query */
const styleEl = document.createElement('style');
styleEl.textContent = `
  @media (max-width: 768px) {
    nav > div > div:nth-child(2) { display: none !important; }
    nav > div > button { display: block !important; }
  }
`;
document.head.appendChild(styleEl);
