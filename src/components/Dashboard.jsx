import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Target, BarChart3, Rocket, Shield, Atom, Lock, Globe, Brain, Scale, Globe2, Dna, Bot } from 'lucide-react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip, PieChart, Pie, Cell,
} from 'recharts';
import careers from '../data/careers.json';
import { analyzeCareer } from './RealityAnalyzer';
import RealityCheckCard from './RealityCheckCard';

const COLORS = ['#f5cb5c', '#d4a83d', '#7dba84', '#e8a832', '#d45d5d', '#c9952e'];

const careerIconMap = {
  shield: Shield, atom: Atom, lock: Lock, globe: Globe, rocket: Rocket,
  brain: Brain, scale: Scale, globe2: Globe2, dna: Dna, bot: Bot,
};

export default function DashboardView() {
  const [profile, setProfile] = useState(null);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const p = localStorage.getItem('futurepath_profile');
    const g = localStorage.getItem('futurepath_goals');
    if (p) setProfile(JSON.parse(p));
    if (g) setGoals(JSON.parse(g));
  }, []);

  const userSkills = useMemo(() =>
    profile?.skills ? profile.skills.split(',').map(s => s.trim()).filter(Boolean) : ['Python', 'Linux', 'Networking'],
    [profile]
  );

  const suggestedCareers = useMemo(() => {
    return careers.map(c => {
      const matchCount = c.requiredSkills.filter(s =>
        userSkills.some(us => s.toLowerCase().includes(us.toLowerCase()) || us.toLowerCase().includes(s.toLowerCase()))
      ).length;
      const score = Math.round((matchCount / c.requiredSkills.length) * 100);
      return { ...c, matchScore: score };
    }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
  }, [userSkills]);

  const radarData = useMemo(() => {
    const allSkills = [...new Set(suggestedCareers.flatMap(c => c.requiredSkills.slice(0, 3)))].slice(0, 8);
    return allSkills.map(skill => ({
      skill: skill.length > 12 ? skill.slice(0, 12) + '…' : skill,
      current: userSkills.some(us => skill.toLowerCase().includes(us.toLowerCase())) ? 70 + Math.floor(Math.random() * 20) : 15 + Math.floor(Math.random() * 20),
      required: 75 + Math.floor(Math.random() * 20),
    }));
  }, [suggestedCareers, userSkills]);

  const pieData = suggestedCareers.map((c, i) => ({
    name: c.title,
    value: c.matchScore || 10,
    color: COLORS[i % COLORS.length],
  }));

  const goalProgress = goals.length > 0
    ? Math.round(goals.reduce((acc, g) => {
        if (g.milestones.length === 0) return acc;
        return acc + (g.milestones.filter(m => m.done).length / g.milestones.length) * 100;
      }, 0) / goals.length)
    : 0;

  return (
    <div>
      <div style={styles.welcomeCard}>
        <div>
          <h2 style={styles.welcomeTitle}>
            Welcome back{profile?.name ? `, ${profile.name}` : ''}!
          </h2>
          <p style={styles.welcomeDesc}>Here&apos;s an overview of your future planning progress.</p>
        </div>
        <div style={styles.quickStats}>
          <div style={styles.quickStat}>
            <span style={styles.quickStatValue}>{userSkills.length}</span>
            <span style={styles.quickStatLabel}>Skills</span>
          </div>
          <div style={styles.quickStat}>
            <span style={{ ...styles.quickStatValue, color: '#d4a83d' }}>{goals.length}</span>
            <span style={styles.quickStatLabel}>Goals</span>
          </div>
          <div style={styles.quickStat}>
            <span style={{ ...styles.quickStatValue, color: '#7dba84' }}>{goalProgress}%</span>
            <span style={styles.quickStatLabel}>Progress</span>
          </div>
        </div>
      </div>

      <div style={styles.grid}>
        {/* Career Match Chart */}
        <motion.div
          style={styles.chartCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 style={styles.cardTitle}><Target size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Career Match Probability</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#333533',
                  border: '1px solid #3d3f3d',
                  borderRadius: '8px',
                  color: '#e8eddf',
                  fontSize: '0.85rem',
                }}
                formatter={(value) => [`${value}% match`, 'Score']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={styles.pieLabels}>
            {pieData.map((d, i) => (
              <div key={i} style={styles.pieLabel}>
                <span style={{ ...styles.pieDot, background: d.color }} />
                <span style={styles.pieLabelText}>{d.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill Radar */}
        <motion.div
          style={styles.chartCard}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 style={styles.cardTitle}><BarChart3 size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Skill Analysis</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData} outerRadius="65%">
              <PolarGrid stroke="#3d3f3d" />
              <PolarAngleAxis dataKey="skill" tick={{ fill: '#cfdbd5', fontSize: 10 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Current" dataKey="current" stroke="#f5cb5c" fill="#f5cb5c" fillOpacity={0.2} strokeWidth={2} />
              <Radar name="Required" dataKey="required" stroke="#d4a83d" fill="#d4a83d" fillOpacity={0.15} strokeWidth={2} />
              <Tooltip
                contentStyle={{
                  background: '#333533',
                  border: '1px solid #3d3f3d',
                  borderRadius: '8px',
                  color: '#e8eddf',
                  fontSize: '0.85rem',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Reality Check */}
      {suggestedCareers.length > 0 && (
        <RealityCheckCard analysis={analyzeCareer(userSkills, suggestedCareers[0])} />
      )}

      {/* Career Suggestions */}
      <motion.div
        style={styles.section}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 style={styles.sectionTitle}><Rocket size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Top Career Matches</h3>
        <div style={styles.careerList}>
          {suggestedCareers.map((career, i) => (
            <div key={career.id} style={styles.careerRow}>
              <div style={styles.careerInfo}>
                <span style={styles.careerIcon}>{(() => { const I = careerIconMap[career.icon] || Shield; return <I size={22} color="#f5cb5c" />; })()}</span>
                <div>
                  <h4 style={styles.careerName}>{career.title}</h4>
                  <span style={styles.careerCategory}>{career.category}</span>
                </div>
              </div>
              <div style={styles.matchBarContainer}>
                <div style={styles.matchBar}>
                  <motion.div
                    style={{
                      ...styles.matchBarFill,
                      background: COLORS[i % COLORS.length],
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${career.matchScore}%` }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
                  />
                </div>
                <span style={{ ...styles.matchPercent, color: COLORS[i % COLORS.length] }}>
                  {career.matchScore}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Goal Progress */}
      {goals.length > 0 && (
        <motion.div
          style={styles.section}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 style={styles.sectionTitle}><Target size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Goal Progress</h3>
          <div style={styles.goalList}>
            {goals.map((goal) => {
              const progress = goal.milestones.length > 0
                ? Math.round((goal.milestones.filter(m => m.done).length / goal.milestones.length) * 100)
                : 0;
              return (
                <div key={goal.id} style={styles.goalRow}>
                  <div style={styles.goalInfo}>
                    <h4 style={styles.goalName}>{goal.title}</h4>
                    <span style={styles.goalTarget}>Target: {goal.targetYear}</span>
                  </div>
                  <div style={styles.goalProgressContainer}>
                    <div style={styles.goalProgressBar}>
                      <motion.div
                        style={{
                          ...styles.goalProgressFill,
                          background: progress === 100 ? '#7dba84' : '#f5cb5c',
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <span style={{
                      ...styles.goalPercent,
                      color: progress === 100 ? '#7dba84' : '#f5cb5c',
                    }}>
                      {progress}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}

const styles = {
  welcomeCard: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '14px',
    padding: '28px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '24px',
  },
  welcomeTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.2rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '6px',
  },
  welcomeDesc: {
    color: '#cfdbd5',
    fontSize: '0.95rem',
  },
  quickStats: {
    display: 'flex',
    gap: '24px',
  },
  quickStat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  quickStatValue: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#f5cb5c',
  },
  quickStatLabel: {
    fontSize: '0.8rem',
    color: '#9aa39d',
    marginTop: '2px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
    gap: '20px',
    marginBottom: '24px',
  },
  chartCard: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '14px',
    padding: '24px',
  },
  cardTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '16px',
  },
  pieLabels: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center',
    marginTop: '8px',
  },
  pieLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  pieDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
  pieLabelText: {
    fontSize: '0.75rem',
    color: '#cfdbd5',
  },
  section: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '14px',
    padding: '24px',
    marginBottom: '24px',
  },
  sectionTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '20px',
  },
  careerList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  careerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  careerInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    minWidth: '200px',
  },
  careerIcon: {
    fontSize: '1.5rem',
  },
  careerName: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#e8eddf',
  },
  careerCategory: {
    fontSize: '0.8rem',
    color: '#9aa39d',
  },
  matchBarContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    maxWidth: '300px',
  },
  matchBar: {
    flex: 1,
    height: '6px',
    background: 'rgba(61, 63, 61, 0.8)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  matchBarFill: {
    height: '100%',
    borderRadius: '3px',
  },
  matchPercent: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.85rem',
    fontWeight: 700,
    minWidth: '40px',
    textAlign: 'right',
  },
  goalList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  goalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
  },
  goalInfo: {
    minWidth: '180px',
  },
  goalName: {
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#e8eddf',
  },
  goalTarget: {
    fontSize: '0.8rem',
    color: '#9aa39d',
  },
  goalProgressContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    maxWidth: '300px',
  },
  goalProgressBar: {
    flex: 1,
    height: '6px',
    background: 'rgba(61, 63, 61, 0.8)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  goalProgressFill: {
    height: '100%',
    borderRadius: '3px',
  },
  goalPercent: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.85rem',
    fontWeight: 700,
    minWidth: '40px',
    textAlign: 'right',
  },
};
