import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { analyzeGoal } from './RealityAnalyzer';
import { GoalRiskIndicator } from './RealityCheckCard';

export default function GoalPlanner() {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('futurepath_goals');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Become Cybersecurity Expert',
        targetYear: 2030,
        skills: ['Networking', 'Threat Intelligence', 'Linux', 'Python'],
        milestones: [
          { text: 'Learn Networking', done: true },
          { text: 'Master Linux', done: true },
          { text: 'Understand Threat Intelligence', done: false },
          { text: 'Build Security Tools', done: false },
        ],
      },
    ];
  });

  const [showForm, setShowForm] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', targetYear: 2030, skills: '', milestones: '' });
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    localStorage.setItem('futurepath_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    const p = localStorage.getItem('futurepath_profile');
    if (p) setProfile(JSON.parse(p));
  }, []);

  const addGoal = () => {
    if (!newGoal.title.trim()) return;
    const goal = {
      id: Date.now(),
      title: newGoal.title,
      targetYear: newGoal.targetYear,
      skills: newGoal.skills.split(',').map(s => s.trim()).filter(Boolean),
      milestones: newGoal.milestones.split(',').map(s => s.trim()).filter(Boolean).map(text => ({ text, done: false })),
    };
    setGoals([...goals, goal]);
    setNewGoal({ title: '', targetYear: 2030, skills: '', milestones: '' });
    setShowForm(false);
  };

  const toggleMilestone = (goalId, milestoneIndex) => {
    setGoals(goals.map(g => {
      if (g.id !== goalId) return g;
      const milestones = [...g.milestones];
      milestones[milestoneIndex] = { ...milestones[milestoneIndex], done: !milestones[milestoneIndex].done };
      return { ...g, milestones };
    }));
  };

  const deleteGoal = (goalId) => {
    setGoals(goals.filter(g => g.id !== goalId));
  };

  const getProgress = (goal) => {
    if (goal.milestones.length === 0) return 0;
    return Math.round((goal.milestones.filter(m => m.done).length / goal.milestones.length) * 100);
  };

  return (
    <div>
      <div style={styles.header}>
        <button className="neon-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Goal'}
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            style={styles.form}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <input
              style={styles.input}
              placeholder="Goal title (e.g., Become AI Expert)"
              value={newGoal.title}
              onChange={e => setNewGoal({ ...newGoal, title: e.target.value })}
            />
            <input
              style={styles.input}
              type="number"
              placeholder="Target Year"
              min="2025"
              max="2040"
              value={newGoal.targetYear}
              onChange={e => setNewGoal({ ...newGoal, targetYear: parseInt(e.target.value) || 2030 })}
            />
            <input
              style={styles.input}
              placeholder="Required skills (comma-separated)"
              value={newGoal.skills}
              onChange={e => setNewGoal({ ...newGoal, skills: e.target.value })}
            />
            <input
              style={styles.input}
              placeholder="Milestones (comma-separated)"
              value={newGoal.milestones}
              onChange={e => setNewGoal({ ...newGoal, milestones: e.target.value })}
            />
            <button className="neon-btn" onClick={addGoal} style={{ marginTop: '8px' }}>
              Create Goal
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={styles.goalsList}>
        {goals.map((goal, index) => (
          <motion.div
            key={goal.id}
            style={styles.goalCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div style={styles.goalHeader}>
              <div>
                <h3 style={styles.goalTitle}>{goal.title}</h3>
                <span style={styles.goalYear}>Target: {goal.targetYear}</span>
              </div>
              <div style={styles.goalActions}>
                <span style={{
                  ...styles.progressBadge,
                  color: getProgress(goal) === 100 ? '#7dba84' : '#f5cb5c',
                }}>
                  {getProgress(goal)}%
                </span>
                <button style={styles.deleteBtn} onClick={() => deleteGoal(goal.id)}><X size={14} /></button>
              </div>
            </div>

            <div style={styles.progressBar}>
              <motion.div
                style={styles.progressFill}
                initial={{ width: 0 }}
                animate={{ width: `${getProgress(goal)}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>

            {goal.skills.length > 0 && (
              <div style={styles.skillTags}>
                {goal.skills.map(skill => (
                  <span key={skill} style={styles.skillTag}>{skill}</span>
                ))}
              </div>
            )}

            <GoalRiskIndicator riskData={analyzeGoal(goal, profile?.skills?.split(',').map(s => s.trim()).filter(Boolean) || [])} />

            <div style={{ ...styles.milestones, marginTop: '10px' }}>
              {goal.milestones.map((milestone, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.milestone,
                    opacity: milestone.done ? 0.6 : 1,
                  }}
                  onClick={() => toggleMilestone(goal.id, i)}
                >
                  <span style={{
                    ...styles.checkbox,
                    background: milestone.done ? '#7dba84' : 'transparent',
                    borderColor: milestone.done ? '#7dba84' : '#4a4c4a',
                  }}>
                    {milestone.done && <Check size={12} />}
                  </span>
                  <span style={{
                    textDecoration: milestone.done ? 'line-through' : 'none',
                    color: milestone.done ? '#9aa39d' : '#cfdbd5',
                  }}>
                    {milestone.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '24px',
  },
  form: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    overflow: 'hidden',
  },
  input: {
    width: '100%',
  },
  goalsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  goalCard: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '12px',
    padding: '24px',
  },
  goalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px',
  },
  goalTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '4px',
  },
  goalYear: {
    fontSize: '0.85rem',
    color: '#9aa39d',
  },
  goalActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  progressBadge: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1rem',
    fontWeight: 700,
  },
  deleteBtn: {
    background: 'rgba(212, 93, 93, 0.08)',
    border: '1px solid rgba(212, 93, 93, 0.2)',
    color: '#d45d5d',
    borderRadius: '8px',
    padding: '4px 10px',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  progressBar: {
    width: '100%',
    height: '4px',
    background: 'rgba(61, 63, 61, 0.8)',
    borderRadius: '2px',
    overflow: 'hidden',
    marginBottom: '16px',
  },
  progressFill: {
    height: '100%',
    borderRadius: '2px',
    background: '#f5cb5c',
  },
  skillTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '16px',
  },
  skillTag: {
    padding: '3px 10px',
    borderRadius: '6px',
    fontSize: '0.75rem',
    background: 'rgba(212, 168, 61, 0.08)',
    color: '#d4a83d',
    border: '1px solid rgba(212, 168, 61, 0.15)',
  },
  milestones: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  milestone: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.15s',
    background: 'rgba(0, 0, 0, 0.15)',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    borderRadius: '5px',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    fontWeight: 700,
    color: '#242423',
    flexShrink: 0,
  },
};
