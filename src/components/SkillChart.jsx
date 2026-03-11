import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function SkillChart({ userSkills = [], requiredSkills = [], title = 'Skill Analysis' }) {
  const allSkills = [...new Set([...requiredSkills, ...userSkills])];

  const data = allSkills.map(skill => ({
    skill,
    'Your Level': userSkills.includes(skill) ? Math.floor(Math.random() * 30) + 60 : Math.floor(Math.random() * 20) + 10,
    'Required': requiredSkills.includes(skill) ? Math.floor(Math.random() * 20) + 80 : 40,
  }));

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>{title}</h3>
      <ResponsiveContainer width="100%" height={350}>
        <RadarChart data={data} outerRadius="70%">
          <PolarGrid stroke="#3d3f3d" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: '#cfdbd5', fontSize: 11 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: '#9aa39d', fontSize: 10 }}
          />
          <Radar
            name="Your Level"
            dataKey="Your Level"
            stroke="#f5cb5c"
            fill="#f5cb5c"
            fillOpacity={0.15}
            strokeWidth={2}
          />
          <Radar
            name="Required"
            dataKey="Required"
            stroke="#d4a83d"
            fill="#d4a83d"
            fillOpacity={0.1}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              background: '#333533',
              border: '1px solid #3d3f3d',
              borderRadius: '8px',
              color: '#e8eddf',
              fontSize: '0.8rem',
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
      <div style={styles.legend}>
        <div style={styles.legendItem}>
          <div style={{ ...styles.legendDot, background: '#f5cb5c' }} />
          <span>Your Level</span>
        </div>
        <div style={styles.legendItem}>
          <div style={{ ...styles.legendDot, background: '#d4a83d' }} />
          <span>Required Level</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: '#333533',
    border: '1px solid #3d3f3d',
    borderRadius: '12px',
    padding: '24px',
  },
  title: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#e8eddf',
    marginBottom: '16px',
    textAlign: 'center',
  },
  legend: {
    display: 'flex',
    justifyContent: 'center',
    gap: '24px',
    marginTop: '8px',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.8rem',
    color: '#cfdbd5',
  },
  legendDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
};
