import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import GoalPlanner from '../components/GoalPlanner';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Goals() {
  return (
    <div className="page-container">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.h1 className="page-title" variants={fadeUp}><Target size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />Goal Planner</motion.h1>
        <motion.p className="page-subtitle" variants={fadeUp}>
          Set long-term personal and career goals. Break them into milestones and track your
          progress toward the future you want to build.
        </motion.p>

        <motion.div variants={fadeUp}>
          <GoalPlanner />
        </motion.div>
      </motion.div>
    </div>
  );
}
