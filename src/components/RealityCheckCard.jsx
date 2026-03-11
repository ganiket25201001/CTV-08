import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const severityColors = {
  high: '#d45d5d',
  medium: '#e8a832',
  low: '#cfdbd5',
};

export default function RealityCheckCard({ analysis, compact = false }) {
  if (!analysis || !analysis.warnings || analysis.warnings.length === 0) return null;

  const { realityScore, warnings, career } = analysis;

  if (compact) {
    return (
      <motion.div
        style={compactStyles.container}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div style={compactStyles.header}>
          <span style={compactStyles.icon}><AlertTriangle size={14} color="#e8a832" /></span>
          <span style={compactStyles.title}>Reality Check</span>
          {realityScore != null && (
            <span style={{
              ...compactStyles.score,
              color: realityScore < 35 ? '#d45d5d' : realityScore < 60 ? '#e8a832' : '#7dba84',
            }}>
              {realityScore}%
            </span>
          )}
        </div>
        <div style={compactStyles.warnings}>
          {warnings.slice(0, 3).map((w, i) => (
            <div key={i} style={compactStyles.row}>
              <span style={{ ...compactStyles.dot, background: severityColors[w.severity] }} />
              <span style={compactStyles.label}>{w.category}</span>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      style={styles.container}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.icon}><AlertTriangle size={18} color="#e8a832" /></span>
          <h3 style={styles.title}>Reality Check</h3>
        </div>
        {realityScore != null && (
          <div style={styles.scoreBadge}>
            <span style={styles.scoreLabel}>Reality Score</span>
            <span style={{
              ...styles.scoreValue,
              color: realityScore < 35 ? '#d45d5d' : realityScore < 60 ? '#e8a832' : '#7dba84',
            }}>
              {realityScore}%
            </span>
          </div>
        )}
      </div>

      {career && (
        <p style={styles.summary}>
          Your plan to become a <strong style={{ color: '#e8eddf' }}>{career.title}</strong> is ambitious.
          Here are realistic challenges to consider:
        </p>
      )}

      <div style={styles.warnings}>
        {warnings.map((warning, i) => (
          <div key={i} style={styles.warningRow}>
            <div style={styles.warningHeader}>
              <span style={{ ...styles.severityDot, background: severityColors[warning.severity] }} />
              <span style={styles.warningCategory}>{warning.category}</span>
              <span style={{
                ...styles.severityLabel,
                color: severityColors[warning.severity],
                background: `${severityColors[warning.severity]}12`,
              }}>
                {warning.severity}
              </span>
            </div>
            <p style={styles.warningMessage}>{warning.message}</p>
          </div>
        ))}
      </div>

      <p style={styles.disclaimer}>
        This does not mean the goal is impossible — it requires sustained effort and long-term commitment.
      </p>
    </motion.div>
  );
}

export function GoalRiskIndicator({ riskData }) {
  if (!riskData) return null;

  const { riskLevel, reasons } = riskData;
  const color = riskLevel === 'high' ? '#d45d5d' : riskLevel === 'medium' ? '#e8a832' : '#9aa39d';

  return (
    <div style={riskStyles.container}>
      <div style={riskStyles.header}>
        <span style={{ ...riskStyles.dot, background: color }} />
        <span style={{ ...riskStyles.level, color }}>
          {riskLevel === 'high' ? 'High Risk' : riskLevel === 'medium' ? 'Moderate Risk' : 'Low Risk'}
        </span>
      </div>
      {reasons.map((r, i) => (
        <p key={i} style={riskStyles.reason}>{r}</p>
      ))}
    </div>
  );
}

const styles = {
  container: {
    background: '#333533',
    border: '1px solid rgba(232, 168, 50, 0.4)',
    borderRadius: '14px',
    padding: '24px',
    marginBottom: '24px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  icon: {
    fontSize: '1.2rem',
  },
  title: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1rem',
    fontWeight: 700,
    color: '#e8a832',
    margin: 0,
  },
  scoreBadge: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '2px',
  },
  scoreLabel: {
    fontSize: '0.7rem',
    color: '#9aa39d',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  scoreValue: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.3rem',
    fontWeight: 700,
  },
  summary: {
    fontSize: '0.9rem',
    color: '#cfdbd5',
    lineHeight: 1.6,
    marginBottom: '20px',
  },
  warnings: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  warningRow: {
    padding: '12px 14px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px',
    borderLeft: '3px solid rgba(232, 168, 50, 0.3)',
  },
  warningHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '6px',
  },
  severityDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  warningCategory: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#e8eddf',
  },
  severityLabel: {
    fontSize: '0.65rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    padding: '2px 6px',
    borderRadius: '4px',
    letterSpacing: '0.04em',
  },
  warningMessage: {
    fontSize: '0.85rem',
    color: '#cfdbd5',
    lineHeight: 1.5,
    margin: 0,
    paddingLeft: '16px',
  },
  disclaimer: {
    fontSize: '0.8rem',
    color: '#9aa39d',
    marginTop: '16px',
    fontStyle: 'italic',
  },
};

const compactStyles = {
  container: {
    background: '#333533',
    border: '1px solid rgba(232, 168, 50, 0.3)',
    borderRadius: '10px',
    padding: '14px 16px',
    marginTop: '12px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  },
  icon: {
    fontSize: '0.9rem',
  },
  title: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#e8a832',
    flex: 1,
  },
  score: {
    fontSize: '0.85rem',
    fontWeight: 700,
  },
  warnings: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  label: {
    fontSize: '0.75rem',
    color: '#cfdbd5',
  },
};

const riskStyles = {
  container: {
    marginTop: '10px',
    padding: '10px 14px',
    background: 'rgba(0, 0, 0, 0.15)',
    borderRadius: '8px',
    borderLeft: '3px solid rgba(232, 168, 50, 0.3)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '4px',
  },
  dot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    flexShrink: 0,
  },
  level: {
    fontSize: '0.75rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  reason: {
    fontSize: '0.78rem',
    color: '#cfdbd5',
    lineHeight: 1.4,
    margin: '2px 0 0 13px',
  },
};
