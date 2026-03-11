import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!form.email || !form.password) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    const result = login(form.email, form.password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <motion.div
        style={styles.container}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={styles.header}>
          <motion.div
            style={styles.iconWrap}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <LogIn size={28} color="#f5cb5c" />
          </motion.div>
          <h1 style={styles.title}>Welcome Back</h1>
          <p style={styles.subtitle}>Sign in to continue your journey</p>
        </div>

        {error && (
          <motion.div
            style={styles.error}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <div style={styles.inputWrap}>
              <Mail size={16} color="#9aa39d" style={styles.inputIcon} />
              <input
                style={styles.input}
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrap}>
              <Lock size={16} color="#9aa39d" style={styles.inputIcon} />
              <input
                style={styles.input}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                style={styles.eyeBtn}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} color="#9aa39d" /> : <Eye size={16} color="#9aa39d" />}
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            className="neon-btn"
            style={styles.submitBtn}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            Sign In
            <ArrowRight size={16} style={{ marginLeft: 8 }} />
          </motion.button>
        </form>

        <div style={styles.defaultCreds}>
          <p style={styles.defaultCredsTitle}>Default Credentials</p>
          <p style={styles.defaultCredsText}>Email: <strong>admin@futurepath.com</strong></p>
          <p style={styles.defaultCredsText}>Password: <strong>futurepath2035</strong></p>
        </div>
      </motion.div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    background: '#242423',
  },
  container: {
    width: '100%',
    maxWidth: '420px',
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '16px',
    padding: '40px 32px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px',
  },
  iconWrap: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '56px',
    height: '56px',
    borderRadius: '14px',
    background: 'rgba(245, 203, 92, 0.1)',
    border: '1px solid rgba(245, 203, 92, 0.2)',
    marginBottom: '16px',
  },
  title: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#e8eddf',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: '#cfdbd5',
  },
  error: {
    padding: '12px 16px',
    borderRadius: '10px',
    background: 'rgba(212, 93, 93, 0.08)',
    border: '1px solid rgba(212, 93, 93, 0.2)',
    color: '#d45d5d',
    fontSize: '0.85rem',
    marginBottom: '20px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#cfdbd5',
  },
  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '14px',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '12px 14px 12px 40px',
    background: '#2a2b2a',
    border: '1px solid #3d3f3d',
    borderRadius: '10px',
    color: '#e8eddf',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.15s',
  },
  eyeBtn: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
  },
  submitBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '13px 24px',
    fontSize: '0.95rem',
    fontWeight: 600,
    marginTop: '8px',
  },
  defaultCreds: {
    marginTop: '24px',
    padding: '14px 16px',
    borderRadius: '10px',
    background: 'rgba(245, 203, 92, 0.06)',
    border: '1px solid rgba(245, 203, 92, 0.15)',
    textAlign: 'center',
  },
  defaultCredsTitle: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#9aa39d',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  defaultCredsText: {
    fontSize: '0.85rem',
    color: '#cfdbd5',
    margin: '2px 0',
  },
};
