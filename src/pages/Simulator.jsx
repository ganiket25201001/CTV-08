import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import DecisionSimulator from '../components/DecisionSimulator';
import Timeline from '../components/Timeline';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Simulator() {
  return (
    <div className="page-container">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.h1 className="page-title" variants={fadeUp}><Gamepad2 size={24} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />Decision Simulator</motion.h1>
        <motion.p className="page-subtitle" variants={fadeUp}>
          Make decisions about your future and see how they unfold. Each choice shapes a different
          scenario for your life in 2035. Explore multiple paths and discover your ideal future.
        </motion.p>

        <motion.div variants={fadeUp}>
          <DecisionSimulator />
        </motion.div>

        <motion.div variants={fadeUp} style={{ marginTop: '60px' }}>
          <Timeline />
        </motion.div>
      </motion.div>
    </div>
  );
}
