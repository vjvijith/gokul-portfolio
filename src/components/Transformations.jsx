import { useState } from 'react';
import { portfolioData } from '../data';
import './Transformations.css';
import { motion } from 'framer-motion';
import ImageModal from './ImageModal';

const Transformations = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="transformations" className="transformations-section">
      <div className="diagonal-line top-line"></div>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Real People, Real Results</span>
          <h2 className="heading-lg">CLIENT <span className="text-accent">TRANSFORMATIONS</span></h2>
        </div>

        <div className="transformations-grid">
          {portfolioData.transformations.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="transformation-card stark-box"
              onClick={() => setSelectedImage(img)}
              style={{ cursor: 'pointer' }}
            >
              <img src={img} alt={`Client transformation ${index + 1}`} loading="lazy" />
              <div className="transformation-overlay">
                <h4>CLIENT REVIEW</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <ImageModal selectedImage={selectedImage} setSelectedImage={setSelectedImage} />
    </section>
  );
};

export default Transformations;
