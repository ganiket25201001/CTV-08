import { motion } from 'framer-motion';
import { Code, Lock, Wrench, Building2, Bot, UserCheck, Shield, GraduationCap, FlaskConical, Award, Clock, Zap } from 'lucide-react';

const defaultTimeline = [
  {
    year: 2025,
    label: 'Learn Programming',
    Icon: Code,
    color: '#f5cb5c',
    description: 'Master Python, JavaScript, and foundational CS concepts. Build small automation scripts and CLI tools.',
    skills: ['Python', 'JavaScript', 'Git', 'Linux Basics'],
    duration: '12 months',
    milestone: 'Foundation',
  },
  {
    year: 2026,
    label: 'Cybersecurity Fundamentals',
    Icon: Lock,
    color: '#cfdbd5',
    description: 'Study networking protocols, cryptography, and ethical hacking. Earn CompTIA Security+ certification.',
    skills: ['Networking', 'Cryptography', 'Ethical Hacking', 'Security+'],
    duration: '12 months',
    milestone: 'Certification',
  },
  {
    year: 2027,
    label: 'Build Security Projects',
    Icon: Wrench,
    color: '#7dba84',
    description: 'Develop a vulnerability scanner, set up a home lab, and contribute to open-source security tools.',
    skills: ['Penetration Testing', 'SIEM Tools', 'Vulnerability Assessment'],
    duration: '12 months',
    milestone: 'Portfolio',
  },
  {
    year: 2028,
    label: 'Internship in Security Operations',
    Icon: Building2,
    color: '#e8a832',
    description: 'Join a SOC team at a mid-size company. Handle real incidents, learn threat triage, and write incident reports.',
    skills: ['Incident Response', 'Threat Analysis', 'SOC Operations', 'Log Analysis'],
    duration: '12 months',
    milestone: 'Industry Entry',
  },
  {
    year: 2030,
    label: 'Specialize in AI Security',
    Icon: Bot,
    color: '#d4a83d',
    description: 'Research adversarial ML attacks, build AI-powered threat detection systems, and publish findings.',
    skills: ['Machine Learning', 'Adversarial AI', 'Threat Intelligence', 'Deep Learning'],
    duration: '24 months',
    milestone: 'Specialization',
  },
  {
    year: 2033,
    label: 'Lead Security Engineer',
    Icon: UserCheck,
    color: '#cfdbd5',
    description: 'Lead a team of 8+ engineers. Design zero-trust architectures and mentor junior security analysts.',
    skills: ['Team Leadership', 'Zero-Trust Architecture', 'Security Strategy', 'Mentoring'],
    duration: '36 months',
    milestone: 'Leadership',
  },
  {
    year: 2035,
    label: 'Cyber Defense Strategist',
    Icon: Shield,
    color: '#f5cb5c',
    description: 'Shape national-level cyber defense policy. Advise governments and Fortune 500 companies on quantum-safe security.',
    skills: ['Quantum Security', 'Policy & Governance', 'Executive Advisory', 'Global Strategy'],
    duration: 'Ongoing',
    milestone: 'Visionary',
  },
];

export default function Timeline({ items = defaultTimeline, title = 'Your Future Roadmap: 2025 - 2035' }) {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>{title}</h3>
      <div style={styles.timeline}>
        <div style={styles.line} />
        {items.map((item, index) => (
          <motion.div
            key={item.year}
            style={{
              ...styles.item,
              flexDirection: index % 2 === 0 ? 'row' : 'row-reverse',
            }}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
          >
            <div style={{
              ...styles.card,
              textAlign: index % 2 === 0 ? 'right' : 'left',
              borderLeft: index % 2 !== 0 ? `3px solid ${item.color}` : '1px solid #3d3f3d',
              borderRight: index % 2 === 0 ? `3px solid ${item.color}` : '1px solid #3d3f3d',
            }}>
              {/* Header: year + milestone badge */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
                marginBottom: '4px',
              }}>
                {index % 2 !== 0 && item.milestone && (
                  <span style={{ ...styles.badge, background: `${item.color}22`, color: item.color, border: `1px solid ${item.color}44` }}>
                    {item.milestone}
                  </span>
                )}
                <span style={{ ...styles.year, color: item.color }}>{item.year}</span>
                {index % 2 === 0 && item.milestone && (
                  <span style={{ ...styles.badge, background: `${item.color}22`, color: item.color, border: `1px solid ${item.color}44` }}>
                    {item.milestone}
                  </span>
                )}
              </div>

              {/* Title */}
              <p style={styles.label}>{item.label}</p>

              {/* Description */}
              {item.description && (
                <p style={styles.description}>{item.description}</p>
              )}

              {/* Skills */}
              {item.skills && item.skills.length > 0 && (
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                  marginTop: '10px',
                  justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
                }}>
                  {item.skills.map((skill) => (
                    <span key={skill} style={styles.skillTag}>{skill}</span>
                  ))}
                </div>
              )}

              {/* Duration */}
              {item.duration && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '10px',
                  justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
                }}>
                  <Clock size={12} color="#9aa39d" />
                  <span style={styles.duration}>{item.duration}</span>
                </div>
              )}
            </div>

            <div style={styles.dotContainer}>
              <motion.div
                style={{
                  ...styles.dot,
                  background: item.color,
                  boxShadow: `0 0 12px ${item.color}55, 0 0 24px ${item.color}22`,
                }}
                whileHover={{ scale: 1.1 }}
              >
                <span style={styles.dotIcon}><item.Icon size={16} color="#242423" /></span>
              </motion.div>
            </div>

            {/* Invisible spacer card for layout balance */}
            <div style={{ ...styles.card, opacity: 0, pointerEvents: 'none' }}>
              <span style={styles.year}>{item.year}</span>
              <p style={styles.label}>{item.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '24px 0',
  },
  title: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#e8eddf',
    textAlign: 'center',
    marginBottom: '40px',
  },
  timeline: {
    position: 'relative',
    maxWidth: '700px',
    margin: '0 auto',
  },
  line: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '2px',
    height: '100%',
    background: 'linear-gradient(to bottom, #f5cb5c, #7dba84, #d4a83d, #cfdbd5, #f5cb5c)',
    opacity: 0.5,
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '32px',
    position: 'relative',
  },
  card: {
    flex: 1,
    padding: '16px 20px',
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '12px',
  },
  year: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.95rem',
    fontWeight: 700,
  },
  label: {
    fontSize: '0.95rem',
    color: '#e8eddf',
    marginTop: '4px',
    fontWeight: 600,
  },
  description: {
    fontSize: '0.82rem',
    color: '#9aa39d',
    marginTop: '6px',
    lineHeight: '1.5',
  },
  badge: {
    fontSize: '0.68rem',
    fontWeight: 600,
    padding: '2px 8px',
    borderRadius: '20px',
    letterSpacing: '0.03em',
    textTransform: 'uppercase',
  },
  skillTag: {
    fontSize: '0.7rem',
    color: '#cfdbd5',
    background: '#2a2b2a',
    border: '1px solid #3d3f3d',
    borderRadius: '6px',
    padding: '2px 8px',
  },
  duration: {
    fontSize: '0.72rem',
    color: '#9aa39d',
  },
  dotContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '60px',
    flexShrink: 0,
    zIndex: 2,
  },
  dot: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  dotIcon: {
    fontSize: '1rem',
  },
};
