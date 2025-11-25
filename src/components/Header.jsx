import React, { useState, useEffect } from 'react';
import logo from '../assets/lugh-logo.png';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <div className="logo-wrapper">
          <img src={logo} alt="Lugh Logo" className="header-logo" />
        </div>

        <nav className="nav-menu">
          <a href="#sobre" className="nav-link">Sobre</a>
          <a href="#performance" className="nav-link">Performance</a>
          <a href="#cases" className="nav-link">Cases</a>
          <a href="#depoimentos" className="nav-link">Depoimentos</a>
        </nav>

        <a href="https://api.whatsapp.com/send?phone=5585996333928&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20Lugh" target="_blank" rel="noopener noreferrer" className="btn btn-sm header-btn">Entrar em contato</a>
      </div>
    </header>
  );
};

export default Header;
