import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import './Introduction.css';

const principles = [
  'Understand the problem',
  'Shape the interface',
  'Build the system',
  'Verify the details',
];

export default function Introduction() {
  return (
    <section id="introduction" className="introduction" aria-labelledby="introduction-title">
      <div className="container introduction__grid">
        <motion.div
          className="introduction__index"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span>01</span>
          <p>Approach</p>
        </motion.div>

        <motion.div
          className="introduction__copy"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="introduction__kicker">How I build</p>
          <h2 id="introduction-title">
            I turn ideas into <span>working applications</span>—from the first interface to the final API.
          </h2>
        </motion.div>

        <div className="introduction__details">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.12 }}
          >
            My work connects thoughtful frontend experiences, Python and Flask backend systems,
            relational databases, and practical AI concepts into complete software.
          </motion.p>

          <ol className="introduction__steps">
            {principles.map((principle, index) => (
              <motion.li
                key={principle}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <span>0{index + 1}</span>
                <strong>{principle}</strong>
                <ArrowDownRight size={16} aria-hidden="true" />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
