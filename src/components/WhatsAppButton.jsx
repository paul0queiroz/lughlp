import React from 'react';
import { MessageCircle } from 'lucide-react';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
    return (
        <a
            href="https://api.whatsapp.com/send?phone=5585996333928&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20Lugh" // Replace with actual number
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float"
            aria-label="Falar no WhatsApp"
        >
            <MessageCircle size={32} />
        </a>
    );
};

export default WhatsAppButton;
