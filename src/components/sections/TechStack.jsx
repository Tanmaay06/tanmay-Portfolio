import { motion } from 'framer-motion';
import './TechStack.css';

const stack = [
  ['React', 'UI', '01'],
  ['JavaScript', 'Language', '02'],
  ['HTML', 'Structure', '03'],
  ['CSS', 'Interface', '04'],
  ['Python', 'Systems', '05'],
  ['Flask', 'API', '06'],
  ['MySQL', 'Data', '07'],
  ['REST APIs', 'Services', '08'],
  ['Git', 'Workflow', '09'],
  ['GitHub', 'Collaboration', '10'],
];

export default function TechStack() {
  return (
    <section id="tech" className="section tech" aria-labelledby="tech-title">
      <div className="container">
        <motion.div
          className="tech__head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="eyebrow"><span className="eyebrow-dot" />Tech stack / 04</span>
          <h2 id="tech-title">Tools chosen to build.<br />Not collected for show.</h2>
        </motion.div>

        <div className="tech__grid">
          {stack.map(([name, kind, index], i) => (
            <motion.div
              className="tech__item"
              key={name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.035 }}
              whileHover={{ y: -5 }}
            >
              <span className="tech__index">{index}</span>
              <strong>{name}</strong>
              <small>{kind}</small>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
