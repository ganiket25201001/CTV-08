import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Brain, Rocket, Atom, Globe, Bot, Dna, Scale, Sparkles, Search, Target, Zap, Calendar, ArrowDown } from 'lucide-react';

const floatingIcons = [
  { Icon: Shield, x: '12%', y: '18%', delay: 0, size: 28, color: '#f5cb5c' },
  { Icon: Brain, x: '82%', y: '22%', delay: 0.5, size: 26, color: '#d4a83d' },
  { Icon: Rocket, x: '8%', y: '72%', delay: 1.0, size: 24, color: '#f5cb5c' },
  { Icon: Atom, x: '88%', y: '68%', delay: 1.5, size: 25, color: '#7dba84' },
  { Icon: Globe, x: '22%', y: '85%', delay: 0.7, size: 22, color: '#e8a832' },
  { Icon: Bot, x: '75%', y: '82%', delay: 1.2, size: 28, color: '#d4a83d' },
  { Icon: Dna, x: '92%', y: '45%', delay: 0.3, size: 20, color: '#7dba84' },
  { Icon: Scale, x: '5%', y: '45%', delay: 0.9, size: 22, color: '#d45d5d' },
];

const orbs = [
  { color: 'rgba(245, 203, 92, 0.15)', size: 300, x: '20%', y: '30%', duration: 18 },
  { color: 'rgba(212, 168, 61, 0.1)', size: 250, x: '75%', y: '60%', duration: 22 },
  { color: 'rgba(125, 186, 132, 0.08)', size: 200, x: '50%', y: '80%', duration: 20 },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div style={styles.hero}>
      {/* Animated gradient orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
            pointerEvents: 'none',
            filter: 'blur(40px)',
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Floating career icons */}
      {floatingIcons.map((item, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: item.x,
            top: item.y,
            pointerEvents: 'none',
            zIndex: 1,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0.4, 0.6],
            scale: 1,
            y: [0, -12, 0, 12, 0],
          }}
          transition={{
            opacity: { delay: item.delay, duration: 1.5 },
            scale: { delay: item.delay, duration: 0.6, type: 'spring' },
            y: { delay: item.delay + 1, duration: 6, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <item.Icon size={item.size} color={item.color} />
        </motion.div>
      ))}

      {/* Grid lines */}
      <div style={styles.gridOverlay} />

      <motion.div
        style={styles.content}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <motion.div
          style={styles.badge}
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          whileHover={{ scale: 1.05 }}
        >
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            style={{ display: 'inline-flex', verticalAlign: 'middle' }}
          >
            <Sparkles size={14} color="#f5cb5c" />
          </motion.span>
          {' '}Welcome to the Future
        </motion.div>

        <motion.h1
          style={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {'Design Your Future'.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.03, duration: 0.3 }}
              style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
          <br />
          <motion.span
            style={styles.titleAccent}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.5, type: 'spring' }}
          >
            in 2035
          </motion.span>
        </motion.h1>

        <motion.p
          style={styles.description}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        >
          Technology is evolving faster than ever. The skills needed in the future will be
          very different from today. This platform helps you explore future careers,
          understand the skills required, and visualize how your decisions today can shape
          your future.
        </motion.p>

        <motion.div
          style={styles.buttons}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.4 }}
        >
          <motion.button
            className="neon-btn"
            style={styles.primaryBtn}
            onClick={() => navigate('/profile')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Rocket size={16} style={{ marginRight: 6 }} /> Start Planning
          </motion.button>
          <motion.button
            className="neon-btn-outline"
            onClick={() => navigate('/careers')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Search size={16} style={{ marginRight: 6 }} /> Explore Careers
          </motion.button>
        </motion.div>

        <motion.div
          style={styles.stats}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
        >
          {[
            { Icon: Target, value: '10+', label: 'Future Careers' },
            { Icon: Zap, value: '50+', label: 'Skills Tracked' },
            { Icon: Calendar, value: '2035', label: 'Target Year' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              style={styles.stat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + i * 0.15 }}
              whileHover={{ scale: 1.08, y: -3 }}
            >
              <stat.Icon size={20} color="#f5cb5c" />
              <span style={styles.statValue}>{stat.value}</span>
              <span style={styles.statLabel}>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          style={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 2, duration: 0.5 },
            y: { delay: 2, duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <ArrowDown size={20} color="#9aa39d" />
        </motion.div>
      </motion.div>
    </div>
  );
}

const styles = {
  hero: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gridOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'radial-gradient(circle at 50% 40%, rgba(245, 203, 92, 0.06) 0%, transparent 60%)',
    pointerEvents: 'none',
  },
  content: {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    maxWidth: '680px',
    padding: '0 24px',
  },
  badge: {
    display: 'inline-block',
    padding: '6px 16px',
    borderRadius: '6px',
    background: 'rgba(245, 203, 92, 0.1)',
    border: '1px solid rgba(245, 203, 92, 0.2)',
    color: '#f5cb5c',
    fontSize: '0.82rem',
    fontWeight: 500,
    marginBottom: '24px',
    cursor: 'default',
  },
  title: {
    fontSize: 'clamp(2rem, 4.5vw, 3rem)',
    fontWeight: 700,
    lineHeight: 1.15,
    marginBottom: '20px',
    color: '#e8eddf',
    letterSpacing: '-0.03em',
  },
  titleAccent: {
    background: 'linear-gradient(135deg, #f5cb5c, #d4a83d)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block',
  },
  description: {
    fontSize: '1rem',
    lineHeight: 1.7,
    color: '#cfdbd5',
    maxWidth: '520px',
    margin: '0 auto 32px',
  },
  buttons: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '48px',
  },
  primaryBtn: {
    padding: '10px 28px',
  },
  stats: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '2px',
    padding: '14px 24px',
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '12px',
    cursor: 'default',
    transition: 'border-color 0.15s',
  },
  statValue: {
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#e8eddf',
    letterSpacing: '-0.02em',
  },
  statLabel: {
    fontSize: '0.72rem',
    color: '#9aa39d',
  },
  scrollIndicator: {
    marginTop: '40px',
    fontSize: '1.2rem',
    color: '#9aa39d',
  },
};
