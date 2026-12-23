import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { WhatsAppIcon } from './Icons.jsx';

export function WhatsAppFloat() {
  const { trust } = useTrust();
  const whatsapp = trust?.contact?.whatsapp?.trim();

  if (whatsapp) {
    const message = encodeURIComponent(
      'Hello Guru Aadnya Charitable Trust, I would like to connect regarding animal welfare support.'
    );
    return (
      <a
        href={`https://wa.me/${whatsapp}?text=${message}`}
        className="floating-wa"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Guru Aadnya on WhatsApp"
      >
        <WhatsAppIcon size={20} />
        <span className="floating-wa-label">WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      to="/report"
      className="floating-wa"
      aria-label="Report an animal in need"
    >
      <WhatsAppIcon size={20} />
      <span className="floating-wa-label">Rescue Desk</span>
    </Link>
  );
}
