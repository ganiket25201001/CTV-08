import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { UserCircle, Mail, Phone, MapPin, FileText, Save, Check } from 'lucide-react';

export default function UserProfile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.h1
          className="page-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <UserCircle size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />
          My Account
        </motion.h1>
        <motion.p
          className="page-subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          Manage your account details and personal information.
        </motion.p>

        <div style={styles.layout}>
          {/* Avatar Section */}
          <motion.div
            style={styles.avatarCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div style={styles.avatarCircle}>
              {form.avatar ? (
                <img src={form.avatar} alt="Avatar" style={styles.avatarImg} />
              ) : (
                <UserCircle size={64} color="#9aa39d" />
              )}
            </div>
            <h3 style={styles.avatarName}>{form.name || 'Your Name'}</h3>
            <p style={styles.avatarEmail}>{form.email}</p>
            <div style={styles.avatarField}>
              <label style={styles.label}>Avatar URL</label>
              <input
                style={styles.input}
                placeholder="https://example.com/avatar.jpg"
                value={form.avatar}
                onChange={e => setForm({ ...form, avatar: e.target.value })}
              />
            </div>
          </motion.div>

          {/* Form Section */}
          <motion.div
            style={styles.formCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 style={styles.formTitle}>Personal Information</h3>

            <div style={styles.fieldRow}>
              <div style={styles.field}>
                <label style={styles.label}>
                  <UserCircle size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Full Name
                </label>
                <input
                  style={styles.input}
                  placeholder="Your full name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>
                  <Mail size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Email
                </label>
                <input
                  style={{ ...styles.input, opacity: 0.6 }}
                  value={form.email}
                  disabled
                />
              </div>
            </div>

            <div style={styles.fieldRow}>
              <div style={styles.field}>
                <label style={styles.label}>
                  <Phone size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Phone
                </label>
                <input
                  style={styles.input}
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>
                  <MapPin size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Location
                </label>
                <input
                  style={styles.input}
                  placeholder="City, Country"
                  value={form.location}
                  onChange={e => setForm({ ...form, location: e.target.value })}
                />
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                <FileText size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Bio
              </label>
              <textarea
                style={{ ...styles.input, minHeight: '100px', resize: 'vertical' }}
                placeholder="Tell us about yourself..."
                value={form.bio}
                onChange={e => setForm({ ...form, bio: e.target.value })}
              />
            </div>

            <div style={styles.actions}>
              <motion.button
                className="neon-btn"
                onClick={handleSave}
                style={styles.saveBtn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {saved ? (
                  <><Check size={16} style={{ marginRight: 6 }} />Saved</>
                ) : (
                  <><Save size={16} style={{ marginRight: 6 }} />Save Changes</>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

const styles = {
  layout: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: '24px',
    alignItems: 'start',
  },
  avatarCard: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '14px',
    padding: '32px 24px',
    textAlign: 'center',
  },
  avatarCircle: {
    width: '96px',
    height: '96px',
    borderRadius: '50%',
    background: '#2a2b2a',
    border: '2px solid #3d3f3d',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
  },
  avatarName: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '4px',
  },
  avatarEmail: {
    fontSize: '0.85rem',
    color: '#9aa39d',
    marginBottom: '20px',
  },
  avatarField: {
    textAlign: 'left',
  },
  formCard: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '14px',
    padding: '32px',
  },
  formTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '24px',
  },
  fieldRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '20px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginBottom: '4px',
  },
  label: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.82rem',
    color: '#cfdbd5',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    background: '#2a2b2a',
    border: '1px solid #3d3f3d',
    borderRadius: '10px',
    color: '#e8eddf',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.15s',
  },
  actions: {
    marginTop: '24px',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  saveBtn: {
    display: 'flex',
    alignItems: 'center',
    padding: '11px 28px',
    fontSize: '0.9rem',
  },
};
