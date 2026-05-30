import { portfolioData } from '../data';
import './About.css';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get to Know Me</span>
          <h2 className="heading-lg">ABOUT GOKUL</h2>
        </div>

        <div className="about-grid">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-text glass"
          >
            <p>{portfolioData.about}</p>
            
            <div className="stats-container">
              <div className="stat-box">
                <h3>2+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-box">
                <h3>30+</h3>
                <p>Active Clients</p>
              </div>
              <div className="stat-box">
                <h3>100%</h3>
                <p>Commitment</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="experience-container"
          >
            <h3 className="heading-md" style={{ marginBottom: '2rem' }}>Work Experience</h3>
            <div className="timeline">
              {portfolioData.experience.map((exp, index) => (
                <div className="timeline-item" key={index}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4>{exp.title}</h4>
                    <h5>{exp.company} | <span>{exp.period}</span></h5>
                    <ul>
                      {exp.description.map((desc, i) => (
                        <li key={i}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="skills-section">
          <h3 className="heading-md" style={{ textAlign: 'center', marginBottom: '2rem', marginTop: '4rem' }}>My Expertise</h3>
          <div className="skills-grid">
            {portfolioData.skills.map((skill, index) => (
              <div className="skill-tag" key={index}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
