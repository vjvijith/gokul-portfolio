import { portfolioData } from '../data';
import './Footer.css';
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h2 className="heading-md">{portfolioData.name}</h2>
            <p className="footer-title">{portfolioData.title}</p>
            <p className="footer-desc">Ready to transform your body? Get in touch today for a personalized training program.</p>
          </div>
          
          <div className="footer-contact">
            <h3 className="heading-md">Contact</h3>
            <ul>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href={`mailto:${portfolioData.contact.email}`}>{portfolioData.contact.email}</a>
              </li>
              <li>
                <FaWhatsapp className="contact-icon" />
                <a href={`https://wa.me/91${portfolioData.contact.phone.replace(/\s/g, '')}`} target="_blank" rel="noreferrer">
                  +91 {portfolioData.contact.phone}
                </a>
              </li>
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>{portfolioData.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
