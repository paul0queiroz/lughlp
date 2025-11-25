import React, { useState, useRef } from 'react';
import { ArrowRight, TrendingUp, Users, BarChart3 } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import Particles from './Particles';
import './Hero.css';

const Hero = () => {
    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
        const rotateY = ((x - centerX) / centerX) * 10;

        setRotate({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotate({ x: 0, y: 0 });
    };

    return (
        <section className="hero-section">
            <Particles />
            <div className="container hero-container">
                <div className="hero-content">
                    <RevealOnScroll delay={0.1}>
                        <div className="hero-badge">PERFORMANCE DIGITAL LUGH</div>
                        <h1 className="hero-headline">
                            Transforme seu negócio em uma <span className="text-gradient">máquina de crescimento previsível</span> com <span className="text-gradient">estratégias guiadas por dados</span>
                        </h1>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.3}>
                        <p className="hero-subtitle">
                            A Lugh estrutura estratégias de performance que aumentam seu faturamento, reduzem custos e criam crescimento previsível.
                        </p>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.5}>
                        <a href="https://api.whatsapp.com/send?phone=5585996333928&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20Lugh" target="_blank" rel="noopener noreferrer" className="btn btn-primary hero-cta">
                            Quero melhorar meus resultados agora
                            <ArrowRight className="icon-right" size={20} />
                        </a>
                    </RevealOnScroll>
                </div>

                <div className="hero-visual" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
                    <div
                        className="dashboard-card"
                        ref={cardRef}
                        style={{
                            transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                            transition: 'transform 0.1s ease-out'
                        }}
                    >
                        <div className="card-header">
                            <div className="card-title">Performance Overview</div>
                            <div className="card-badge">Live</div>
                        </div>
                        <div className="metrics-grid">
                            <div className="metric-item">
                                <div className="metric-label">Receita</div>
                                <div className="metric-value text-gradient">R$ 1.2M</div>
                                <div className="metric-trend positive">
                                    <TrendingUp size={16} /> +124%
                                </div>
                            </div>
                            <div className="metric-item">
                                <div className="metric-label">ROAS</div>
                                <div className="metric-value">8.5x</div>
                                <div className="metric-trend positive">
                                    <BarChart3 size={16} /> +42%
                                </div>
                            </div>
                            <div className="metric-item">
                                <div className="metric-label">Leads</div>
                                <div className="metric-value">3,450</div>
                                <div className="metric-trend positive">
                                    <Users size={16} /> +15%
                                </div>
                            </div>
                        </div>
                        <div className="chart-placeholder">
                            <div className="chart-bar" style={{ height: '40%' }}></div>
                            <div className="chart-bar" style={{ height: '60%' }}></div>
                            <div className="chart-bar" style={{ height: '50%' }}></div>
                            <div className="chart-bar" style={{ height: '80%' }}></div>
                            <div className="chart-bar" style={{ height: '70%' }}></div>
                            <div className="chart-bar" style={{ height: '90%' }}></div>
                            <div className="chart-bar active" style={{ height: '100%' }}></div>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="glow-orb orb-1"></div>
                    <div className="glow-orb orb-2"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
