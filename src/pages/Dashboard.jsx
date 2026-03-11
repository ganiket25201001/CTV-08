import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import DashboardView from '../components/Dashboard';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Dashboard() {
  return (
    <div className="page-container">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.h1 className="page-title" variants={fadeUp}><BarChart3 size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />Dashboard</motion.h1>
        <motion.p className="page-subtitle" variants={fadeUp}>
          Your personalized overview — career matches, skill analysis, goal progress, and future simulation results at a glance.
        </motion.p>

        <motion.div variants={fadeUp}>
          <DashboardView />
        </motion.div>
      </motion.div>
    </div>
  );
}
