import React, { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import './Cases.css';

const Cases = () => {
    const scrollRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    const handleScrollEvent = () => {
        const { current } = scrollRef;
        if (current) {
            const { scrollLeft, scrollWidth, clientWidth } = current;
            const maxScroll = scrollWidth - clientWidth;
            const progress = (scrollLeft / maxScroll) * 100;
            setScrollProgress(Math.min(100, Math.max(0, progress)));
        }
    };

    useEffect(() => {
        handleScrollEvent();
        window.addEventListener('resize', handleScrollEvent);
        return () => window.removeEventListener('resize', handleScrollEvent);
    }, []);

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            // Get card width + gap
            const card = current.querySelector('.case-card');
            const cardWidth = card ? card.offsetWidth : 350;
            const gap = 24; // approximate gap or get from computed style
            const scrollAmount = cardWidth + gap;

            current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const cases = [
        {
            title: "Dodog Wellcare",
            category: "Petshop completo",
            results: ["+147 agendamentos em 30 dias", "Aumento do fluxo geral de clientes", "Reforço de marca e organização do atendimento"],
            description: "Campanhas de performance focadas em conversão, reforço da marca e aumento de fluxo com apoio de estratégia orientada por dados."
        },
        {
            title: "Fena Moda Fitness",
            category: "Moda fitness feminina",
            results: ["Primeiras vendas em menos de 24h", "Crescimento acelerado de faturamento", "Validação rápida da oferta"],
            description: "Construímos a presença digital desde zero com campanhas focadas em validação rápida, conversão e escala de vendas."
        },
        {
            title: "PDRAL Store",
            category: "Moda masculina",
            results: ["Aumento imediato no fluxo de clientes", "Crescimento real no faturamento", "Atração de compradores qualificados"],
            description: "Criamos estratégias de performance orientadas a compradores reais, reduzindo custos e ampliando o retorno sobre investimento."
        },
        {
            title: "Novix HUB",
            category: "Empresa de tecnologia",
            results: ["Aumento de fechamentos", "Previsibilidade de vendas", "Aumento na autoridade"],
            description: "Criamos uma presença digital fortalecendo a marca e direcionando para um público alvo qualificado que correspondia a demanda fornecida, com isso o funil foi criado aumentando a previsilidade nas vendas."
        }
    ];

    return (
        <section id="cases" className="section cases-section">
            <div className="container">
                <div className="cases-header">
                    <RevealOnScroll>
                        <div className="section-badge">CASES DE SUCESSO</div>
                        <h2 className="section-headline">
                            Negócios que transformaram <br />
                            <span className="text-gradient">seus resultados</span> com a Lugh
                        </h2>
                    </RevealOnScroll>
                </div>

                <div className="cases-carousel" ref={scrollRef} onScroll={handleScrollEvent}>
                    {cases.map((item, index) => (
                        <div key={index} className="case-card">
                            <div className="case-content">
                                <div className="case-category">{item.category}</div>
                                <h3 className="case-title">{item.title}</h3>
                                <ul className="case-results">
                                    {item.results.map((result, idx) => (
                                        <li key={idx}>
                                            <CheckCircle2 size={16} className="check-icon" />
                                            {result}
                                        </li>
                                    ))}
                                </ul>
                                <p className="case-desc">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cases-footer">
                    <div className="progress-bar-container">
                        <div className="progress-bar">
                            <div
                                className="progress-indicator"
                                style={{ width: `${scrollProgress}%` }}
                            ></div>
                        </div>
                    </div>
                    <div className="cases-nav">
                        <button className="nav-btn" onClick={() => scroll('left')}>
                            <ArrowLeft size={24} />
                        </button>
                        <button className="nav-btn" onClick={() => scroll('right')}>
                            <ArrowRight size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Cases;
