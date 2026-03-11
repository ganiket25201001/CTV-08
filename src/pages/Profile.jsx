import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserCircle, Home as HomeIcon, FlaskConical, Palette, Users, Check, ArrowRight } from 'lucide-react';

const interestOptions = [
  'Cybersecurity', 'Artificial Intelligence', 'Quantum Computing', 'Climate Tech',
  'Space Technology', 'Neurotechnology', 'Ethics & Governance', 'Extended Reality',
  'Biotechnology', 'Robotics & Automation', 'Data Science', 'Blockchain',
];

const workStyles = [
  { label: 'Remote', value: 'remote', Icon: HomeIcon },
  { label: 'Research', value: 'research', Icon: FlaskConical },
  { label: 'Creative', value: 'creative', Icon: Palette },
  { label: 'Leadership', value: 'leadership', Icon: Users },
];

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: '',
    education: '',
    interests: [],
    skills: '',
    dreamCareer: '',
    workStyle: '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('futurepath_profile');
    if (stored) {
      setProfile(JSON.parse(stored));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('futurepath_profile', JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleInterest = (interest) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest],
    }));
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
          <UserCircle size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />Build Your Profile
        </motion.h1>
        <motion.p
          className="page-subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          Tell us about yourself so we can personalize your future career roadmap and skill recommendations.
        </motion.p>

        <div style={styles.form}>
          {/* Name */}
          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              style={styles.input}
              placeholder="Enter your name"
              value={profile.name}
              onChange={e => setProfile({ ...profile, name: e.target.value })}
            />
          </div>

          {/* Education Level */}
          <div style={styles.field}>
            <label style={styles.label}>Current Education Level</label>
            <select
              style={styles.input}
              value={profile.education}
              onChange={e => setProfile({ ...profile, education: e.target.value })}
            >
              <option value="">Select education level</option>
              <option value="high-school">High School</option>
              <option value="undergraduate">Undergraduate</option>
              <option value="graduate">Graduate (Masters)</option>
              <option value="phd">PhD / Doctorate</option>
              <option value="professional">Working Professional</option>
              <option value="self-taught">Self-Taught / Bootcamp</option>
            </select>
          </div>

          {/* Interests */}
          <div style={styles.field}>
            <label style={styles.label}>Areas of Interest</label>
            <div style={styles.chipGrid}>
              {interestOptions.map(interest => (
                <motion.button
                  key={interest}
                  style={{
                    ...styles.chip,
                    ...(profile.interests.includes(interest) ? styles.chipActive : {}),
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div style={styles.field}>
            <label style={styles.label}>Current Skills</label>
            <textarea
              style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }}
              placeholder="e.g., Python, Linux, Networking, Machine Learning (comma-separated)"
              value={profile.skills}
              onChange={e => setProfile({ ...profile, skills: e.target.value })}
            />
          </div>

          {/* Dream Career */}
          <div style={styles.field}>
            <label style={styles.label}>Dream Career</label>
            <input
              style={styles.input}
              placeholder="e.g., AI Security Architect"
              value={profile.dreamCareer}
              onChange={e => setProfile({ ...profile, dreamCareer: e.target.value })}
            />
          </div>

          {/* Work Style */}
          <div style={styles.field}>
            <label style={styles.label}>Preferred Work Style</label>
            <div style={styles.workStyleGrid}>
              {workStyles.map(ws => (
                <motion.button
                  key={ws.value}
                  style={{
                    ...styles.workStyleBtn,
                    ...(profile.workStyle === ws.value ? styles.workStyleBtnActive : {}),
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setProfile({ ...profile, workStyle: ws.value })}
                >
                  <ws.Icon size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                  {ws.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={styles.actions}>
            <button className="neon-btn" onClick={handleSave} style={{ minWidth: '160px' }}>
              {saved ? <><Check size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Saved!</> : 'Save Profile'}
            </button>
            <button
              className="neon-btn-outline"
              onClick={() => navigate('/careers')}
            >
              Explore Careers <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 4 }} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const styles = {
  form: {
    maxWidth: '700px',
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.85rem',
    color: '#cfdbd5',
    fontWeight: 600,
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '10px',
    color: '#e8eddf',
    fontSize: '0.95rem',
  },
  chipGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  chip: {
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: 500,
    background: 'rgba(61, 63, 61, 0.5)',
    border: '1px solid #3d3f3d',
    color: '#cfdbd5',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  chipActive: {
    background: 'rgba(245, 203, 92, 0.1)',
    borderColor: '#f5cb5c',
    color: '#f5cb5c',
  },
  workStyleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '10px',
  },
  workStyleBtn: {
    padding: '14px 16px',
    borderRadius: '10px',
    fontSize: '0.95rem',
    background: 'rgba(61, 63, 61, 0.5)',
    border: '1px solid #3d3f3d',
    color: '#cfdbd5',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  workStyleBtnActive: {
    background: 'rgba(245, 203, 92, 0.1)',
    borderColor: '#f5cb5c',
    color: '#f5cb5c',
  },
  actions: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    paddingTop: '8px',
  },
};
