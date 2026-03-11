import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, ArrowRight, Shield, Atom, Lock, Globe, Rocket, Brain, Scale, Globe2, Dna, Bot } from 'lucide-react';

const iconMap = {
  shield: Shield,
  atom: Atom,
  lock: Lock,
  globe: Globe,
  rocket: Rocket,
  brain: Brain,
  scale: Scale,
  globe2: Globe2,
  dna: Dna,
  bot: Bot,
};

export default function CareerCard({ career, onClick, index = 0 }) {
  const IconComp = iconMap[career.icon] || Shield;
  return (
    <motion.div
      style={styles.card}
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.35, type: 'spring', stiffness: 200, damping: 20 }}
      whileHover={{
        y: -6,
        scale: 1.02,
        boxShadow: '0 12px 32px rgba(0,0,0,0.35)',
        borderColor: '#4a4c4a',
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick?.(career)}
    >
      <div style={styles.header}>
        <motion.span
          style={styles.icon}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: index * 0.06 + 0.2, type: 'spring', stiffness: 300 }}
        >
          <IconComp size={28} color="#f5cb5c" />
        </motion.span>
        <motion.div
          style={styles.growthBadge}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.06 + 0.3 }}
        >
          <TrendingUp size={12} style={{ marginRight: 4 }} /> {career.growth}%
        </motion.div>
      </div>

      <h3 style={styles.title}>{career.title}</h3>
      <p style={styles.description}>{career.description}</p>

      <div style={styles.salary}>
        <span style={styles.salaryLabel}><DollarSign size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 2 }} />Salary (2035)</span>
        <span style={styles.salaryValue}>{career.salaryPrediction}</span>
      </div>

      <div style={styles.skills}>
        {career.requiredSkills.slice(0, 4).map((skill, i) => (
          <motion.span
            key={skill}
            style={styles.skillTag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.06 + 0.35 + i * 0.05 }}
            whileHover={{ scale: 1.1, background: 'rgba(212, 168, 61, 0.15)' }}
          >
            {skill}
          </motion.span>
        ))}
        {career.requiredSkills.length > 4 && (
          <span style={styles.moreTag}>+{career.requiredSkills.length - 4}</span>
        )}
      </div>

      <div style={styles.footer}>
        <span style={styles.category}>{career.category}</span>
        <motion.span
          style={styles.explore}
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          Explore <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 4 }} />
        </motion.span>
      </div>
    </motion.div>
  );
}

const styles = {
  card: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '12px',
    padding: '24px',
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
    transition: 'border-color 0.15s ease',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '14px',
  },
  icon: {
    fontSize: '2rem',
  },
  growthBadge: {
    padding: '3px 10px',
    borderRadius: '6px',
    background: 'rgba(125, 186, 132, 0.1)',
    color: '#7dba84',
    fontSize: '0.75rem',
    fontWeight: 600,
  },
  title: {
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '8px',
    letterSpacing: '-0.01em',
  },
  description: {
    fontSize: '0.85rem',
    color: '#cfdbd5',
    lineHeight: 1.6,
    marginBottom: '16px',
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  salary: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 12px',
    background: '#2a2b2a',
    borderRadius: '8px',
    marginBottom: '14px',
  },
  salaryLabel: {
    fontSize: '0.75rem',
    color: '#9aa39d',
  },
  salaryValue: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#f5cb5c',
  },
  skills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '16px',
  },
  skillTag: {
    padding: '3px 8px',
    borderRadius: '5px',
    fontSize: '0.72rem',
    fontWeight: 500,
    background: 'rgba(212, 168, 61, 0.08)',
    color: '#f5cb5c',
  },
  moreTag: {
    padding: '3px 8px',
    borderRadius: '5px',
    fontSize: '0.72rem',
    fontWeight: 500,
    background: 'rgba(245, 203, 92, 0.08)',
    color: '#f5cb5c',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid #3d3f3d',
  },
  category: {
    fontSize: '0.75rem',
    color: '#9aa39d',
  },
  explore: {
    fontSize: '0.8rem',
    fontWeight: 500,
    color: '#f5cb5c',
  },
};
