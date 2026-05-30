import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-bg-image" style={{ backgroundImage: `url(${portfolioData.gallery[1]})` }}></div>
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-text-wrapper"
        >
          <h2 className="hero-subtitle">TRAIN LIKE A BEAST</h2>
          <h1 className="heading-xl hero-title">
            NO <span className="text-accent">EXCUSES.</span><br />
            JUST RESULTS.
          </h1>
          <p className="hero-description">
            I'm {portfolioData.name}, head coach and personal trainer. Stop wishing for a better body and start working for it.
          </p>
          
          <div className="hero-cta">
            <a href="#programs" className="btn btn-primary">VIEW PROGRAMS</a>
            <a href="#contact" className="btn btn-secondary">CONTACT ME</a>
          </div>
        </motion.div>
      </div>
      <div className="diagonal-line" style={{ bottom: '-2px' }}></div>
    </section>
  );
};

export default Hero;
