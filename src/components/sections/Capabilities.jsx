import { motion } from 'framer-motion';
import { Code2, Server, Database, BrainCircuit, ArrowUpRight } from 'lucide-react';
import './Capabilities.css';

const capabilities = [
  { id: '01', title: 'Frontend Development', text: 'Responsive interfaces, reusable React components, accessible interactions, and purposeful motion.', tools: ['React.js', 'JavaScript', 'HTML5', 'CSS3'], icon: Code2 },
  { id: '02', title: 'Backend Development', text: 'Structured application logic, RESTful endpoints, validation, and clean service boundaries.', tools: ['Python', 'Flask', 'REST APIs'], icon: Server },
  { id: '03', title: 'Database Management', text: 'Relational data models, MySQL schemas, SQL queries, and integrity-focused application data.', tools: ['MySQL', 'SQL', 'Schema Design'], icon: Database },
  { id: '04', title: 'AI & Intelligent Apps', text: 'Exploring document processing, retrieval workflows, and practical AI features for real users.', tools: ['AI Concepts', 'Data Analysis', 'RAG'], icon: BrainCircuit },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="section capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <motion.div
          className="section-head section-head--split"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" />Capabilities / 02</span>
            <h2 className="section-title" id="capabilities-title">One workflow.<br />Four disciplines.</h2>
          </div>
          <p class="section-subtitle">From interface decisions to API behavior and database structure, I build with the whole application in view.</p>
        </motion.div>

        <div className="capabilities__list">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="capability-row"
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.06 }}
              >
                <div className="capability-row__number">{item.id}</div>
                <div className="capability-row__icon"><Icon size={24} strokeWidth={1.5} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="capability-row__tools">
                  {item.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
                <ArrowUpRight className="capability-row__arrow" size={18} aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
