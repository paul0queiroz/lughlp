import React from 'react';
import { Star } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import './Testimonials.css';

const Testimonials = () => {
    const reviews = [
        {
            text: "A Lugh nos ajudou a organizar nossa presença digital e transformar campanhas em resultado real. Profissionalismo, estratégia e visão de negócio andam juntos aqui.",
            author: "Cliente da área de serviços",
            role: "CS",
            stars: 5
        },
        {
            text: "Desde o site até o tráfego, o cuidado com cada detalhe é nítido. A equipe entende o negócio antes de mexer em qualquer anúncio.",
            author: "Cliente do varejo",
            role: "CV",
            stars: 5
        }
    ];

    return (
        <section id="depoimentos" className="section testimonials-section">
            <div className="container">
                <div className="section-header">
                    <RevealOnScroll>
                        <div className="section-badge">DEPOIMENTOS</div>
                        <h2 className="section-title">
                            O que clientes falam sobre a <span className="text-gradient">Lugh</span>
                        </h2>
                    </RevealOnScroll>
                </div>

                <div className="testimonials-grid">
                    {reviews.map((review, index) => (
                        <RevealOnScroll key={index} delay={index * 0.2}>
                            <div className="testimonial-card">
                                <div className="stars">
                                    {[...Array(review.stars)].map((_, i) => (
                                        <Star key={i} size={20} fill="#A78BFA" color="#A78BFA" />
                                    ))}
                                </div>
                                <p className="testimonial-text">"{review.text}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">
                                        {review.role}
                                    </div>
                                    <div className="author-info">
                                        <div className="author-name">{review.author}</div>
                                    </div>
                                </div>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
