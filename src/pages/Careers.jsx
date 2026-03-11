import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Telescope, DollarSign, TrendingUp, GraduationCap, Wrench, BarChart3, X, Shield, Atom, Lock, Globe, Rocket, Brain, Scale, Globe2, Dna, Bot } from 'lucide-react';
import CareerCard from '../components/CareerCard';
import SkillChart from '../components/SkillChart';
import careers from '../data/careers.json';

const careerIconMap = {
  shield: Shield, atom: Atom, lock: Lock, globe: Globe, rocket: Rocket,
  brain: Brain, scale: Scale, globe2: Globe2, dna: Dna, bot: Bot,
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Careers() {
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [filter, setFilter] = useState('All');
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const p = localStorage.getItem('futurepath_profile');
    if (p) setProfile(JSON.parse(p));
  }, []);

  const categories = ['All', ...new Set(careers.map(c => c.category))];

  const filtered = filter === 'All' ? careers : careers.filter(c => c.category === filter);

  const userSkills = useMemo(() =>
    profile?.skills ? profile.skills.split(',').map(s => s.trim()).filter(Boolean) : ['Python', 'Linux', 'Networking'],
    [profile]
  );

  return (
    <div className="page-container">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.h1 className="page-title" variants={fadeUp}><Telescope size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />Future Career Explorer</motion.h1>
        <motion.p className="page-subtitle" variants={fadeUp}>
          Discover the top careers expected in 2035. Click on any career to explore required skills,
          education paths, and how your current skills compare.
        </motion.p>

        {/* Category Filter */}
        <motion.div style={styles.filters} variants={fadeUp}>
          {categories.map(cat => (
            <motion.button
              key={cat}
              style={{
                ...styles.filterBtn,
                ...(filter === cat ? styles.filterBtnActive : {}),
              }}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Career Grid */}
        <div style={styles.grid}>
          {filtered.map((career, i) => (
            <CareerCard
              key={career.id}
              career={career}
              index={i}
              onClick={setSelectedCareer}
            />
          ))}
        </div>

        {/* Career Detail Panel */}
        <AnimatePresence>
          {selectedCareer && (
            <motion.div
              style={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCareer(null)}
            >
              <motion.div
                style={styles.detailPanel}
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 60, scale: 0.95 }}
                onClick={e => e.stopPropagation()}
              >
                <button style={styles.closeBtn} onClick={() => setSelectedCareer(null)}><X size={16} /></button>

                <div style={styles.detailHeader}>
                  <span style={styles.detailIcon}>{(() => { const I = careerIconMap[selectedCareer.icon] || Shield; return <I size={36} color="#f5cb5c" />; })()}</span>
                  <div>
                    <h2 style={styles.detailTitle}>{selectedCareer.title}</h2>
                    <span style={styles.detailCategory}>{selectedCareer.category}</span>
                  </div>
                </div>

                <p style={styles.detailDesc}>{selectedCareer.description}</p>

                <div style={styles.detailGrid}>
                  <div style={styles.detailBox}>
                    <h4 style={styles.detailBoxTitle}><DollarSign size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Salary Prediction</h4>
                    <p style={styles.detailBoxValue}>{selectedCareer.salaryPrediction}</p>
                  </div>
                  <div style={styles.detailBox}>
                    <h4 style={styles.detailBoxTitle}><TrendingUp size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Growth Rate</h4>
                    <p style={{ ...styles.detailBoxValue, color: '#7dba84' }}>{selectedCareer.growth}%</p>
                  </div>
                </div>

                <div style={styles.detailSection}>
                  <h4 style={styles.detailSectionTitle}><GraduationCap size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Education Path</h4>
                  <p style={styles.detailSectionText}>{selectedCareer.educationPath}</p>
                </div>

                <div style={styles.detailSection}>
                  <h4 style={styles.detailSectionTitle}><Wrench size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Technology Stack</h4>
                  <div style={styles.techTags}>
                    {selectedCareer.techStack.map(t => (
                      <span key={t} style={styles.techTag}>{t}</span>
                    ))}
                  </div>
                </div>

                <div style={styles.detailSection}>
                  <h4 style={styles.detailSectionTitle}><BarChart3 size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Skill Gap Analysis</h4>
                  <div style={styles.skillComparison}>
                    {selectedCareer.requiredSkills.map(skill => {
                      const hasSkill = userSkills.some(us =>
                        skill.toLowerCase().includes(us.toLowerCase()) || us.toLowerCase().includes(skill.toLowerCase())
                      );
                      return (
                        <div key={skill} style={styles.skillRow}>
                          <span style={{
                            ...styles.skillIndicator,
                            background: hasSkill ? '#7dba84' : '#d45d5d',
                          }} />
                          <span style={styles.skillName}>{skill}</span>
                          <span style={{
                            ...styles.skillStatus,
                            color: hasSkill ? '#7dba84' : '#d45d5d',
                          }}>
                            {hasSkill ? 'Mastered' : 'To Learn'}
                          </span>
                          {!hasSkill && (
                            <span style={styles.skillTime}>~{Math.floor(Math.random() * 6) + 3} months</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <SkillChart
                  userSkills={userSkills}
                  requiredSkills={selectedCareer.requiredSkills}
                  title={`Skill Radar: ${selectedCareer.title}`}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

const styles = {
  filters: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
    marginBottom: '32px',
  },
  filterBtn: {
    padding: '8px 18px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: 500,
    background: 'rgba(61, 63, 61, 0.5)',
    border: '1px solid #3d3f3d',
    color: '#cfdbd5',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  filterBtnActive: {
    background: 'rgba(245, 203, 92, 0.1)',
    borderColor: '#f5cb5c',
    color: '#f5cb5c',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
    gap: '20px',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '20px',
  },
  detailPanel: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '16px',
    padding: '36px',
    maxWidth: '700px',
    width: '100%',
    maxHeight: '85vh',
    overflow: 'auto',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'rgba(212, 93, 93, 0.08)',
    border: '1px solid rgba(212, 93, 93, 0.2)',
    color: '#d45d5d',
    borderRadius: '8px',
    padding: '8px 14px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  detailHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '20px',
  },
  detailIcon: {
    fontSize: '3rem',
  },
  detailTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#e8eddf',
  },
  detailCategory: {
    fontSize: '0.85rem',
    color: '#9aa39d',
  },
  detailDesc: {
    fontSize: '1rem',
    color: '#cfdbd5',
    lineHeight: 1.7,
    marginBottom: '24px',
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    marginBottom: '24px',
  },
  detailBox: {
    padding: '16px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px',
    border: '1px solid #3d3f3d',
  },
  detailBoxTitle: {
    fontSize: '0.8rem',
    color: '#9aa39d',
    marginBottom: '6px',
    fontFamily: 'Inter, sans-serif',
    fontWeight: 500,
  },
  detailBoxValue: {
    fontSize: '1.05rem',
    fontWeight: 700,
    color: '#f5cb5c',
    fontFamily: 'Inter, sans-serif',
  },
  detailSection: {
    marginBottom: '24px',
  },
  detailSectionTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '10px',
  },
  detailSectionText: {
    fontSize: '0.95rem',
    color: '#cfdbd5',
    lineHeight: 1.6,
  },
  techTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  techTag: {
    padding: '6px 14px',
    borderRadius: '6px',
    fontSize: '0.82rem',
    background: 'rgba(245, 203, 92, 0.08)',
    color: '#f5cb5c',
    border: '1px solid rgba(245, 203, 92, 0.15)',
  },
  skillComparison: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  skillRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderRadius: '8px',
    background: 'rgba(0, 0, 0, 0.15)',
  },
  skillIndicator: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  skillName: {
    flex: 1,
    fontSize: '0.9rem',
    color: '#e8eddf',
  },
  skillStatus: {
    fontSize: '0.8rem',
    fontWeight: 600,
  },
  skillTime: {
    fontSize: '0.75rem',
    color: '#9aa39d',
  },
};
