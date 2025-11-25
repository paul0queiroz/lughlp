import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import './CTA.css';

const CTA = () => {
    return (
        <section className="section cta-section">
            <div className="container cta-container">
                <div className="cta-content">
                    <RevealOnScroll>
                        <h2 className="section-title">
                            Quer saber se a Performance Lugh é para o <span className="text-gradient">seu negócio?</span>
                        </h2>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.2}>
                        <p className="section-subtitle">
                            Vamos analisar seu cenário, entender seus objetivos e te mostrar como aumentar resultados — sem compromisso.
                        </p>
                    </RevealOnScroll>

                    <RevealOnScroll delay={0.4}>
                        <a href="https://api.whatsapp.com/send?phone=5585996333928&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20Lugh" target="_blank" rel="noopener noreferrer" className="btn btn-primary big-cta">
                            Falar com um especialista agora
                            <ArrowRight size={24} />
                        </a>
                    </RevealOnScroll>

                    <RevealOnScroll delay={0.6}>
                        <div className="cta-notes">
                            <span>Resposta rápida</span> • <span>Sem compromisso</span> • <span>Atendimento humano</span>
                        </div>
                    </RevealOnScroll>
                </div>
            </div>
        </section>
    );
};

export default CTA;
