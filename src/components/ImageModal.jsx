import { motion, AnimatePresence } from 'framer-motion';
import './ImageModal.css';

const ImageModal = ({ selectedImage, setSelectedImage }) => {
  if (!selectedImage) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedImage(null)}
      >
        <motion.img 
          src={selectedImage} 
          alt="Enlarged view" 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="modal-image"
          onClick={(e) => e.stopPropagation()}
        />
        <button className="modal-close" onClick={() => setSelectedImage(null)}>
          &times;
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default ImageModal;
