import React from 'react';
import { TrendingUp, ShieldCheck, BarChart2, Zap } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import './Value.css';

const Value = () => {
    const benefits = [
        {
            icon: <TrendingUp size={24} />,
            title: "Mais vendas com custo menor",
            description: "Otimização constante para reduzir o CAC e aumentar o ROI."
        },
        {
            icon: <ShieldCheck size={24} />,
            title: "Escala com previsibilidade",
            description: "Processos validados para crescer sem perder o controle."
        },
        {
            icon: <BarChart2 size={24} />,
            title: "Análise completa do funil",
            description: "Visão 360º de toda a jornada do cliente."
        },
        {
            icon: <Zap size={24} />,
            title: "Velocidade e eficiência",
            description: "Implementação ágil e resultados rápidos."
        }
    ];

    return (
        <section id="performance" className="section value-section">
            <div className="container value-container">
                <div className="value-content">
                    <RevealOnScroll>
                        <div className="section-badge">GERAMOS RESULTADOS</div>
                        <h2 className="section-title">
                            Nós não gerenciamos campanhas. <br />
                            <span className="text-gradient">Construímos crescimento.</span>
                        </h2>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.2}>
                        <p className="section-subtitle">
                            Estratégia clara e previsibilidade para seu negócio crescer de forma sustentável e acelerada.
                        </p>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.4}>
                        <a href="https://api.whatsapp.com/send?phone=5585996333928&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20Lugh" target="_blank" rel="noopener noreferrer" className="btn btn-primary value-cta">
                            Quero agendar uma análise
                        </a>
                    </RevealOnScroll>
                </div>

                <div className="value-grid">
                    {benefits.map((benefit, index) => (
                        <RevealOnScroll key={index} delay={index * 0.1}>
                            <div className="value-card">
                                <div className="value-icon">
                                    {benefit.icon}
                                </div>
                                <h3 className="value-card-title">{benefit.title}</h3>
                                <p className="value-card-desc">{benefit.description}</p>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Value;
