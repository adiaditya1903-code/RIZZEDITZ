import { MessageCircle } from 'lucide-react';
import { studioConfig } from '../assets/studioConfig';

export default function WhatsAppButton() {
  const number = studioConfig.brand.whatsappNumber;

  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float-btn"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={20} />
      <span className="whatsapp-float-label">WhatsApp</span>
    </a>
  );
}
