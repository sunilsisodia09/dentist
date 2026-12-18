
"use client";

import { Phone, MessageCircle } from "lucide-react";
import "./FloatingContact.css";

export default function FloatingContact() {
  const phone = "7088677608";

  return (
    <div className="floating-contact">
      <a
        href={`tel:${phone}`}
        className="floating-call"
        aria-label="Call Bharat Dental Hospital"
        title="Call Us"
      >
        <Phone size={23} />
      </a>

      <a
        href={`https://wa.me/91${phone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="WhatsApp Bharat Dental Hospital"
        title="WhatsApp Us"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
