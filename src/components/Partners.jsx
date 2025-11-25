import React from 'react';
import './Partners.css';
import logo1 from '../assets/partners/logo1.png';
import logo2 from '../assets/partners/logo2.png';
import logo3 from '../assets/partners/logo3.png';
import logo4 from '../assets/partners/logo4.png';
import logo5 from '../assets/partners/logo5.png';
import logo6 from '../assets/partners/logo6.png';

const Partners = () => {
    // Duplicate logos to ensure seamless scrolling
    // In a real scenario, we might have more logos. 
    // Since we have 6, we'll repeat them to fill the width and allow scrolling.
    const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo1, logo2, logo3, logo4, logo5, logo6];

    return (
        <section className="partners-section">
            <div className="partners-container">
                <div className="partners-track">
                    {/* Render logos twice for the infinite loop effect */}
                    {[...logos, ...logos].map((logo, index) => (
                        <div key={index} className="partner-logo">
                            <img src={logo} alt={`Partner logo ${index}`} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
