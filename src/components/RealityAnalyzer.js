import careers from '../data/careers.json';

const careerMeta = {
  'AI Security Architect': { competitionLevel: 'Very High', typicalYears: '8–12', educationLevel: 'Master\'s or PhD', volatility: 'High', burnoutRisk: 'High' },
  'Quantum Software Engineer': { competitionLevel: 'Very High', typicalYears: '8–12', educationLevel: 'PhD preferred', volatility: 'Very High', burnoutRisk: 'Moderate' },
  'Cyber Defense Strategist': { competitionLevel: 'High', typicalYears: '8–12', educationLevel: 'Master\'s + CISSP', volatility: 'Moderate', burnoutRisk: 'High' },
  'Climate Technology Engineer': { competitionLevel: 'Moderate', typicalYears: '5–8', educationLevel: 'Master\'s recommended', volatility: 'Moderate', burnoutRisk: 'Moderate' },
  'Space Infrastructure Engineer': { competitionLevel: 'Very High', typicalYears: '10–15', educationLevel: 'Master\'s or PhD', volatility: 'Moderate', burnoutRisk: 'High' },
  'Neural Interface Designer': { competitionLevel: 'Very High', typicalYears: '10–15', educationLevel: 'PhD preferred', volatility: 'Very High', burnoutRisk: 'High' },
  'Digital Ethics Officer': { competitionLevel: 'Moderate', typicalYears: '5–8', educationLevel: 'Master\'s recommended', volatility: 'Low', burnoutRisk: 'Low' },
  'Metaverse Experience Architect': { competitionLevel: 'High', typicalYears: '6–10', educationLevel: 'Bachelor\'s + portfolio', volatility: 'Very High', burnoutRisk: 'Moderate' },
  'Biotech Data Scientist': { competitionLevel: 'High', typicalYears: '6–10', educationLevel: 'Master\'s or PhD', volatility: 'Moderate', burnoutRisk: 'Moderate' },
  'Autonomous Systems Engineer': { competitionLevel: 'High', typicalYears: '6–10', educationLevel: 'Master\'s recommended', volatility: 'High', burnoutRisk: 'High' },
};

const defaultMeta = { competitionLevel: 'High', typicalYears: '6–10', educationLevel: 'Master\'s recommended', volatility: 'Moderate', burnoutRisk: 'Moderate' };

function computeSkillMatch(userSkills, requiredSkills) {
  if (!requiredSkills || requiredSkills.length === 0) return 0;
  const matched = requiredSkills.filter(req =>
    userSkills.some(us =>
      req.toLowerCase().includes(us.toLowerCase()) || us.toLowerCase().includes(req.toLowerCase())
    )
  ).length;
  return Math.round((matched / requiredSkills.length) * 100);
}

function getSkillGaps(userSkills, requiredSkills) {
  return requiredSkills.filter(req =>
    !userSkills.some(us =>
      req.toLowerCase().includes(us.toLowerCase()) || us.toLowerCase().includes(req.toLowerCase())
    )
  );
}

export function analyzeCareer(userSkills, career) {
  const meta = careerMeta[career.title] || defaultMeta;
  const matchPercent = computeSkillMatch(userSkills, career.requiredSkills);
  const gaps = getSkillGaps(userSkills, career.requiredSkills);

  const warnings = [];

  // Skill gap
  if (matchPercent <= 60) {
    warnings.push({
      category: 'Skill Gap',
      severity: matchPercent <= 30 ? 'high' : 'medium',
      message: `You currently meet ${matchPercent}% of the typical skill requirements for ${career.title}. Missing: ${gaps.join(', ')}.`,
    });
  }

  // Competition
  if (meta.competitionLevel === 'Very High' || meta.competitionLevel === 'High') {
    warnings.push({
      category: 'Competition',
      severity: meta.competitionLevel === 'Very High' ? 'high' : 'medium',
      message: `This field is ${meta.competitionLevel.toLowerCase()} in competition. Many candidates hold advanced degrees or years of specialized experience.`,
    });
  }

  // Time investment
  warnings.push({
    category: 'Time Investment',
    severity: 'medium',
    message: `Reaching a senior-level position typically requires ${meta.typicalYears} years of education, experience, and specialization.`,
  });

  // Education
  if (meta.educationLevel.includes('PhD') || meta.educationLevel.includes('Master')) {
    warnings.push({
      category: 'Education Barrier',
      severity: meta.educationLevel.includes('PhD') ? 'high' : 'medium',
      message: `This career often requires ${meta.educationLevel} level specialization.`,
    });
  }

  // Industry volatility
  if (meta.volatility === 'Very High' || meta.volatility === 'High') {
    warnings.push({
      category: 'Market Volatility',
      severity: meta.volatility === 'Very High' ? 'high' : 'medium',
      message: 'This industry evolves rapidly. Skills required today may change significantly within the next decade.',
    });
  }

  // Burnout
  if (meta.burnoutRisk === 'High') {
    warnings.push({
      category: 'Workload Risk',
      severity: 'medium',
      message: 'This role often involves high pressure, long hours, and continuous learning requirements.',
    });
  }

  const realityScore = Math.min(100, Math.max(0, Math.round(
    matchPercent * 0.4 +
    (meta.competitionLevel === 'Very High' ? 5 : meta.competitionLevel === 'High' ? 15 : 25) +
    (meta.volatility === 'Very High' ? 5 : meta.volatility === 'High' ? 10 : 15) +
    (meta.burnoutRisk === 'High' ? 5 : 10)
  )));

  return { matchPercent, realityScore, warnings, career, gaps, meta };
}

export function analyzeGoal(goal, userSkillsRaw) {
  const userSkills = userSkillsRaw || [];
  const matchedCareer = careers.find(c =>
    c.title.toLowerCase().includes(goal.title.toLowerCase()) ||
    goal.title.toLowerCase().includes(c.title.toLowerCase().split(' ')[0])
  );

  const goalSkills = goal.skills || [];
  const matched = goalSkills.filter(gs =>
    userSkills.some(us =>
      gs.toLowerCase().includes(us.toLowerCase()) || us.toLowerCase().includes(gs.toLowerCase())
    )
  ).length;
  const skillMatch = goalSkills.length > 0 ? Math.round((matched / goalSkills.length) * 100) : 50;

  const currentYear = new Date().getFullYear();
  const yearsLeft = (goal.targetYear || 2030) - currentYear;
  const progress = goal.milestones.length > 0
    ? Math.round((goal.milestones.filter(m => m.done).length / goal.milestones.length) * 100)
    : 0;

  let riskLevel = 'low';
  const reasons = [];

  if (skillMatch < 40) {
    riskLevel = 'high';
    reasons.push('Significant skill gaps remain for this goal.');
  } else if (skillMatch < 70) {
    riskLevel = riskLevel === 'high' ? 'high' : 'medium';
    reasons.push('Some required skills still need development.');
  }

  if (yearsLeft <= 2 && progress < 50) {
    riskLevel = 'high';
    reasons.push(`Only ${yearsLeft} year${yearsLeft === 1 ? '' : 's'} remain with ${progress}% progress.`);
  } else if (yearsLeft <= 4 && progress < 30) {
    riskLevel = riskLevel === 'high' ? 'high' : 'medium';
    reasons.push(`${yearsLeft} years left with only ${progress}% progress — may require accelerated effort.`);
  }

  if (matchedCareer) {
    const meta = careerMeta[matchedCareer.title] || defaultMeta;
    if (meta.competitionLevel === 'Very High') {
      riskLevel = riskLevel === 'low' ? 'medium' : riskLevel;
      reasons.push('The associated field is highly competitive.');
    }
  }

  if (reasons.length === 0) {
    reasons.push('On track. Continue maintaining steady progress.');
  }

  return { riskLevel, reasons, skillMatch, yearsLeft, progress };
}

export function analyzeSimulatorResult(scenarioKey) {
  const scenarioCareerMap = {
    cybersecurity: 'AI Security Architect',
    ai: 'Biotech Data Scientist',
    startup: 'Metaverse Experience Architect',
    corporate: 'Autonomous Systems Engineer',
    leadership: 'Digital Ethics Officer',
    global: 'Climate Technology Engineer',
  };

  const careerTitle = scenarioCareerMap[scenarioKey] || 'AI Security Architect';
  const career = careers.find(c => c.title === careerTitle) || careers[0];

  const profile = localStorage.getItem('futurepath_profile');
  const parsed = profile ? JSON.parse(profile) : null;
  const userSkills = parsed?.skills
    ? parsed.skills.split(',').map(s => s.trim()).filter(Boolean)
    : ['Python', 'Linux', 'Networking'];

  return analyzeCareer(userSkills, career);
}
