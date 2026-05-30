import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="nav-logo">GOKUL<span>.</span></a>
        
        <ul className="nav-links">
          <li><a href="#home">HOME</a></li>
          <li><a href="#programs">PROGRAMS</a></li>
          <li><a href="#transformations">REVIEWS</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#gallery">GALLERY</a></li>
          <li><a href="#contact" className="btn btn-primary nav-btn">HIRE ME</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
