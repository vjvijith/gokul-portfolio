import { portfolioData } from '../data';
import './Programs.css';
import { motion } from 'framer-motion';

const Programs = () => {
  return (
    <section id="programs" className="programs-section">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <span className="section-subtitle">Membership Options</span>
          <h2 className="heading-lg">TRAINING PROGRAMS</h2>
        </div>

        <div className="programs-grid">
          {portfolioData.programs.map((program, index) => (
            <motion.div 
              key={program.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="program-card stark-box"
            >
              <h3 className="heading-md">{program.title}</h3>
              <p className="program-price">{program.price}</p>
              <p className="program-duration">{program.duration}</p>
              
              <ul className="program-features">
                {program.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              
              <a href="#contact" className="btn btn-secondary w-100" style={{ width: '100%', marginTop: 'auto' }}>
                SELECT PLAN
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
