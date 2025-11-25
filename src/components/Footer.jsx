import React from 'react';
import { Instagram, Linkedin, Facebook } from 'lucide-react';
import logo from '../assets/lugh-logo.png';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-logo">
                    <img src={logo} alt="Lugh Logo" className="footer-logo-img" />
                </div>

                <div className="footer-links">
                    <a href="#" className="footer-link">Termos de Uso</a>
                    <a href="#" className="footer-link">Política de Privacidade</a>
                </div>

                <div className="footer-social">
                    <a href="https://www.instagram.com/lughbr/" target="_blank" rel="noopener noreferrer" className="social-icon"><Instagram size={20} /></a>
                    <a href="#" className="social-icon"><Linkedin size={20} /></a>
                    <a href="https://www.facebook.com/profile.php?id=61583988009736" target="_blank" rel="noopener noreferrer" className="social-icon"><Facebook size={20} /></a>
                </div>

                <div className="footer-copy">
                    © 2025 Lugh Performance. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
