import { useState } from 'react';
import { portfolioData } from '../data';
import './Gallery.css';
import { motion } from 'framer-motion';
import ImageModal from './ImageModal';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Real Results</span>
          <h2 className="heading-lg">TRAINING GALLERY</h2>
        </div>

        <div className="gallery-grid">
          {portfolioData.gallery.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="gallery-item"
              onClick={() => setSelectedImage(img)}
            >
              <img src={img} alt={`Training gallery ${index + 1}`} loading="lazy" />
            </motion.div>
          ))}
        </div>
      </div>
      
      <ImageModal selectedImage={selectedImage} setSelectedImage={setSelectedImage} />
    </section>
  );
};

export default Gallery;
