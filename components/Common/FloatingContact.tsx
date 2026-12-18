
"use client";

import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import "./FloatingContact.css";

export default function FloatingContact() {
  const phone = "7088677608";

  return (
    <div className="floating-contact">
      {/* Call Button */}
      <a
        href={`tel:${phone}`}
        className="floating-call"
        aria-label="Call Bharat Dental Hospital"
        title="Call Us"
      >
        <FaPhoneAlt />
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/91${phone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="WhatsApp Bharat Dental Hospital"
        title="WhatsApp Us"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
