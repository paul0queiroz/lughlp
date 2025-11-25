import React from 'react';
import { Award, PenTool, Briefcase, Eye } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import './WhyLugh.css';

const WhyLugh = () => {
    const [activeStep, setActiveStep] = React.useState(0);
    const sectionRef = React.useRef(null);

    const differentials = [
        {
            icon: <Award size={48} />,
            title: "Especialistas em performance digital",
            description: "Time sênior com experiência em grandes contas e diversos nichos.",
            visual: "expert"
        },
        {
            icon: <PenTool size={48} />,
            title: "Criativos e copy focados em conversão",
            description: "Produção de anúncios que não só chamam atenção, mas vendem.",
            visual: "creative"
        },
        {
            icon: <Briefcase size={48} />,
            title: "Visão de negócio, não só plataforma",
            description: "Entendemos de margem, LTV e CAC para escalar com lucro.",
            visual: "business"
        },
        {
            icon: <Eye size={48} />,
            title: "Transparência e acompanhamento constante",
            description: "Dashboards em tempo real e reuniões periódicas de alinhamento.",
            visual: "transparency"
        }
    ];

    React.useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;

            const { top, height } = sectionRef.current.getBoundingClientRect();
            const scrollPosition = -top;

            // Calculate progress through the section (0 to 1)
            // We use a slightly smaller height to ensure the last step is reached comfortably
            const progress = Math.max(0, Math.min(1, scrollPosition / (height - window.innerHeight)));

            const totalSteps = differentials.length;
            const currentStep = Math.min(
                totalSteps - 1,
                Math.floor(progress * totalSteps)
            );

            setActiveStep(currentStep);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [differentials.length]);

    return (
        <section ref={sectionRef} className="section why-section-interactive">
            <div className="sticky-wrapper">
                <div className="container">
                    <div className="why-header-interactive">
                        <RevealOnScroll>
                            <div className="section-badge">POR QUE ESCOLHER A LUGH</div>
                            <h2 className="section-title">
                                Por que a Lugh é <span className="text-gradient">diferente</span>
                            </h2>
                        </RevealOnScroll>
                        <RevealOnScroll delay={0.2}>
                            <p className="stats-text">+50 empresas atendidas</p>
                        </RevealOnScroll>
                    </div>

                    <div className="interactive-card-container">
                        <div className="interactive-card">
                            <div className="card-content-wrapper">
                                <div className="card-text-content">
                                    <div className="step-indicator">
                                        {differentials.map((_, idx) => (
                                            <div
                                                key={idx}
                                                className={`step-dot ${idx === activeStep ? 'active' : ''}`}
                                            />
                                        ))}
                                    </div>
                                    <h3 className={`card-title-large fade-in`}>
                                        {differentials[activeStep].title}
                                    </h3>
                                    <p className="card-desc-large">
                                        {differentials[activeStep].description}
                                    </p>
                                </div>

                                <div className="card-visual-content">
                                    <div className={`visual-display ${differentials[activeStep].visual}`}>
                                        <div className="visual-icon-large">
                                            {differentials[activeStep].icon}
                                        </div>
                                        {/* Dynamic Visual Elements based on type */}
                                        {differentials[activeStep].visual === 'expert' && (
                                            <div className="visual-effect pulse-ring"></div>
                                        )}
                                        {differentials[activeStep].visual === 'creative' && (
                                            <div className="visual-effect floating-shapes">
                                                <div className="shape s1"></div>
                                                <div className="shape s2"></div>
                                            </div>
                                        )}
                                        {differentials[activeStep].visual === 'business' && (
                                            <div className="visual-effect bar-chart-anim">
                                                <div className="bar b1"></div>
                                                <div className="bar b2"></div>
                                                <div className="bar b3"></div>
                                            </div>
                                        )}
                                        {differentials[activeStep].visual === 'transparency' && (
                                            <div className="visual-effect scanner-line"></div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyLugh;
