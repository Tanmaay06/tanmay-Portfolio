import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './ConstellationMap.css';

const nodes = [
  { id: 'about', label: 'About', index: '01', x: 17, y: 42 },
  { id: 'capabilities', label: 'Capabilities', index: '02', x: 35, y: 22 },
  { id: 'projects', label: 'Selected work', index: '03', x: 54, y: 48 },
  { id: 'tech', label: 'Technology', index: '04', x: 72, y: 26 },
  { id: 'experience', label: 'Experience', index: '05', x: 86, y: 60 },
];

export default function ConstellationMap({ onNavigate }) {
  return (
    <section id="constellation" className="constellation section" aria-labelledby="constellation-title">
      <div className="container constellation__grid">
        <motion.div
          className="constellation__copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className="eyebrow"><span className="eyebrow-dot" />Portfolio map</span>
          <h2 id="constellation-title">A constellation of<br />things I build.</h2>
          <p>Explore the systems, disciplines and milestones that shape my work.</p>
        </motion.div>

        <div className="constellation__field" aria-label="Interactive portfolio map">
          <svg className="constellation__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M17 42 C24 26, 28 20, 35 22 S47 54, 54 48 S64 20, 72 26 S80 58, 86 60" />
          </svg>
          {nodes.map((node, index) => (
            <motion.button
              key={node.id}
              type="button"
              className="constellation__node"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              onClick={() => onNavigate('home', node.id)}
            >
              <span className="constellation__orbit" aria-hidden="true" />
              <span className="constellation__dot" aria-hidden="true" />
              <span className="constellation__text">
                <small>{node.index}</small>
                <strong>{node.label}</strong>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
