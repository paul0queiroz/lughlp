import React from 'react';
import { Target, Sliders, BrainCircuit } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import './Pillars.css';

const Pillars = () => {
    const pillars = [
        {
            icon: <Target size={32} />,
            title: "Estratégia de Conversão",
            description: "Criativos, segmentações e páginas estruturadas com foco no comportamento real do cliente."
        },
        {
            icon: <Sliders size={32} />,
            title: "Otimização Contínua",
            description: "Monitoramento, testes e ajustes guiados por dados para maximizar o retorno."
        },
        {
            icon: <BrainCircuit size={32} />,
            title: "Inteligência de Performance",
            description: "Análise de oferta, funil, métricas e comportamento para decisões precisas."
        }
    ];

    return (
        <section id="sobre" className="section pillars-section">
            <div className="container">
                <div className="section-header">
                    <RevealOnScroll>
                        <h2 className="section-title">Aumentamos seu faturamento com <span className="text-gradient">estratégia e dados</span></h2>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.2}>
                        <p className="section-subtitle">Três pilares que estruturam todo o trabalho de performance da Lugh.</p>
                    </RevealOnScroll>
                </div>

                <div className="pillars-grid">
                    {pillars.map((pillar, index) => (
                        <RevealOnScroll key={index} delay={index * 0.2}>
                            <div className="pillar-card">
                                <div className="pillar-icon-wrapper">
                                    {pillar.icon}
                                </div>
                                <h3 className="pillar-title">{pillar.title}</h3>
                                <p className="pillar-description">{pillar.description}</p>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pillars;
