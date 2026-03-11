import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Bot, Rocket, Globe2, Home, Plane, Building2, Earth, GraduationCap, ScrollText, FlaskConical, Wrench, DollarSign, Star, Beaker, Users, Shield, Brain, Building, Briefcase, MapPin, RotateCcw } from 'lucide-react';
import { analyzeSimulatorResult } from './RealityAnalyzer';
import RealityCheckCard from './RealityCheckCard';

const decisions = [
  {
    id: 1,
    question: 'What area would you like to focus on?',
    options: [
      { label: 'Study Cybersecurity', value: 'cybersecurity', icon: Lock, weight: { security: 3, ai: 1 } },
      { label: 'Focus on AI Research', value: 'ai', icon: Bot, weight: { ai: 3, security: 1 } },
      { label: 'Start a Tech Startup', value: 'startup', icon: Rocket, weight: { startup: 3, leadership: 2 } },
      { label: 'Work at Global Tech Company', value: 'corporate', icon: Globe2, weight: { corporate: 3, leadership: 1 } },
    ],
  },
  {
    id: 2,
    question: 'Where would you prefer to work?',
    options: [
      { label: 'Remote from Home', value: 'remote', icon: Home, weight: { remote: 2 } },
      { label: 'Move Abroad', value: 'abroad', icon: Plane, weight: { global: 3 } },
      { label: 'Major Tech Hub', value: 'hub', icon: Building2, weight: { corporate: 2 } },
      { label: 'Travel While Working', value: 'nomad', icon: Earth, weight: { startup: 1, global: 2 } },
    ],
  },
  {
    id: 3,
    question: 'What education path interests you?',
    options: [
      { label: "Master's Degree", value: 'masters', icon: GraduationCap, weight: { ai: 2, security: 2 } },
      { label: 'Professional Certifications', value: 'certs', icon: ScrollText, weight: { security: 2, corporate: 1 } },
      { label: 'PhD Research', value: 'phd', icon: FlaskConical, weight: { ai: 3 } },
      { label: 'Self-Taught + Projects', value: 'self', icon: Wrench, weight: { startup: 3 } },
    ],
  },
  {
    id: 4,
    question: 'What drives you most?',
    options: [
      { label: 'Financial Success', value: 'money', icon: DollarSign, weight: { corporate: 2, startup: 2 } },
      { label: 'Making an Impact', value: 'impact', icon: Star, weight: { security: 2, global: 2 } },
      { label: 'Innovation & Discovery', value: 'innovation', icon: Beaker, weight: { ai: 3, startup: 1 } },
      { label: 'Leading Teams', value: 'leadership', icon: Users, weight: { leadership: 3, corporate: 1 } },
    ],
  },
];

const scenarios = {
  cybersecurity: {
    title: 'Cybersecurity Architect',
    Icon: Shield,
    color: '#f5cb5c',
    description: 'You become a Cybersecurity Architect protecting global infrastructure using AI defense systems. You lead a team of quantum-encryption specialists and design zero-trust architectures for critical systems.',
    salary: '$250,000+',
    location: 'Global Defense Command Center',
  },
  ai: {
    title: 'AI Research Scientist',
    Icon: Brain,
    color: '#d4a83d',
    description: 'You pioneer breakthrough AI systems at a leading research lab. Your work on neural architectures revolutionizes how machines learn and interact with humans.',
    salary: '$300,000+',
    location: 'Advanced AI Research Lab',
  },
  startup: {
    title: 'Tech Startup Founder',
    Icon: Rocket,
    color: '#f5cb5c',
    description: 'You launch a cybersecurity startup building autonomous threat detection tools. Your company becomes a unicorn, protecting millions of users worldwide.',
    salary: 'Equity-based ($500K+)',
    location: 'Your Own HQ',
  },
  corporate: {
    title: 'VP of Engineering',
    Icon: Building,
    color: '#7dba84',
    description: 'You rise to VP of Engineering at a Fortune 50 tech company, leading thousands of engineers building next-generation platforms used by billions.',
    salary: '$400,000+',
    location: 'Silicon Valley / Global',
  },
  leadership: {
    title: 'Chief Technology Officer',
    Icon: Briefcase,
    color: '#e8a832',
    description: 'You become CTO of a leading technology firm, shaping the future of technology strategy and driving innovation across multiple business units.',
    salary: '$350,000+',
    location: 'Corporate Headquarters',
  },
  global: {
    title: 'International Tech Consultant',
    Icon: Earth,
    color: '#d4a83d',
    description: 'You become a world-renowned technology consultant, advising governments and corporations across continents on digital transformation and cybersecurity.',
    salary: '$280,000+',
    location: 'Worldwide',
  },
};

export default function DecisionSimulator() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const handleChoice = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentStep < decisions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const getScenario = () => {
    const scores = {};
    answers.forEach(answer => {
      Object.entries(answer.weight).forEach(([key, value]) => {
        scores[key] = (scores[key] || 0) + value;
      });
    });

    const topKey = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || 'cybersecurity';
    return scenarios[topKey] || scenarios.cybersecurity;
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResult(false);
  };

  if (showResult) {
    const scenario = getScenario();
    return (
      <motion.div
        style={styles.resultContainer}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div style={styles.resultHeader}>
          <scenario.Icon size={48} color={scenario.color} />
          <h2 style={{ ...styles.resultTitle, color: scenario.color }}>{scenario.title}</h2>
        </div>
        <p style={styles.resultDesc}>{scenario.description}</p>
        <div style={styles.resultStats}>
          <div style={styles.resultStat}>
            <span style={styles.resultStatLabel}><DollarSign size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Expected Salary</span>
            <span style={{ ...styles.resultStatValue, color: '#7dba84' }}>{scenario.salary}</span>
          </div>
          <div style={styles.resultStat}>
            <span style={styles.resultStatLabel}><MapPin size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />Location</span>
            <span style={styles.resultStatValue}>{scenario.location}</span>
          </div>
        </div>
        <div style={styles.choicesSummary}>
          <h4 style={styles.choicesTitle}>Your Choices:</h4>
          {answers.map((answer, i) => (
            <div key={i} style={styles.choiceItem}>
              <span style={styles.choiceNum}>#{i + 1}</span>
              {answer.label}
            </div>
          ))}
        </div>
        <div style={{ marginTop: '24px', textAlign: 'left' }}>
          <RealityCheckCard analysis={analyzeSimulatorResult(Object.entries(
            answers.reduce((scores, answer) => {
              Object.entries(answer.weight).forEach(([key, value]) => {
                scores[key] = (scores[key] || 0) + value;
              });
              return scores;
            }, {})
          ).sort((a, b) => b[1] - a[1])[0]?.[0] || 'cybersecurity')} />
        </div>

        <button className="neon-btn" onClick={reset} style={{ marginTop: '24px' }}>
          <RotateCcw size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />Try Again
        </button>
      </motion.div>
    );
  }

  const current = decisions[currentStep];

  return (
    <div style={styles.container}>
      <div style={styles.progressBar}>
        <div style={{
          ...styles.progressFill,
          width: `${((currentStep) / decisions.length) * 100}%`,
        }} />
      </div>
      <p style={styles.step}>Question {currentStep + 1} of {decisions.length}</p>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
        >
          <h2 style={styles.question}>{current.question}</h2>
          <div style={styles.options}>
            {current.options.map((option) => (
              <motion.button
                key={option.value}
                style={styles.optionBtn}
                whileHover={{
                  scale: 1.02,
                  borderColor: '#f5cb5c',
                  boxShadow: '0 4px 20px rgba(245, 203, 92, 0.1)',
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleChoice(option)}
              >
                <option.icon size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 10, color: '#f5cb5c' }} />
                {option.label}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  progressBar: {
    width: '100%',
    height: '4px',
    background: 'rgba(61, 63, 61, 0.8)',
    borderRadius: '2px',
    marginBottom: '12px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: '#f5cb5c',
    borderRadius: '2px',
    transition: 'width 0.5s ease',
  },
  step: {
    fontSize: '0.85rem',
    color: '#9aa39d',
    marginBottom: '24px',
    textAlign: 'center',
  },
  question: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.25rem',
    fontWeight: 600,
    color: '#e8eddf',
    textAlign: 'center',
    marginBottom: '32px',
    lineHeight: 1.4,
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  optionBtn: {
    padding: '16px 22px',
    borderRadius: '12px',
    background: '#333533',
    border: '1px solid #3d3f3d',
    color: '#e8eddf',
    fontSize: '1rem',
    fontWeight: 500,
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  resultContainer: {
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto',
    padding: '40px 24px',
    background: '#333533',
    borderRadius: '16px',
    border: '1px solid #3d3f3d',
  },
  resultHeader: {
    marginBottom: '20px',
  },
  resultTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '1.5rem',
    fontWeight: 700,
    marginTop: '12px',
  },
  resultDesc: {
    fontSize: '1rem',
    color: '#cfdbd5',
    lineHeight: 1.7,
    marginBottom: '24px',
  },
  resultStats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '32px',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  resultStat: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  resultStatLabel: {
    fontSize: '0.85rem',
    color: '#9aa39d',
  },
  resultStatValue: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#e8eddf',
  },
  choicesSummary: {
    textAlign: 'left',
    padding: '16px 20px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '12px',
  },
  choicesTitle: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#9aa39d',
    marginBottom: '12px',
  },
  choiceItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '8px 0',
    color: '#cfdbd5',
    fontSize: '0.9rem',
    borderBottom: '1px solid #3d3f3d',
  },
  choiceNum: {
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#f5cb5c',
  },
};
