
/* Floating Contact Container */

.floating-contact {
  position: fixed !important;
  right: 22px !important;
  left: auto !important;
  bottom: 25px !important;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;

  width: 60px;
  height: auto;

  z-index: 99999;
  pointer-events: none;
}

/* Common Button */

.floating-contact a {
  position: relative;
  flex-shrink: 0;

  width: 56px;
  height: 56px;
  min-width: 56px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
  color: #fff;
  text-decoration: none;

  pointer-events: auto;
  box-sizing: border-box;

  box-shadow: 0 5px 18px rgba(0, 0, 0, 0.2);

  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

/* Phone */

.floating-contact .floating-call {
  background: linear-gradient(135deg, #168f82, #08766c);
}

.floating-call svg {
  width: 23px;
  height: 23px;
}

/* WhatsApp */

.floating-contact .floating-whatsapp {
  background: linear-gradient(135deg, #25d366, #128c7e);
}

.floating-whatsapp svg {
  width: 31px;
  height: 31px;
}

/* Hover */

.floating-contact .floating-call:hover,
.floating-contact .floating-whatsapp:hover {
  transform: scale(1.1);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
}

/* Tablet */

@media (max-width: 768px) {
  .floating-contact {
    right: 16px !important;
    bottom: 22px !important;
    gap: 12px;
    width: 52px;
  }

  .floating-contact a {
    width: 50px;
    height: 50px;
    min-width: 50px;
  }

  .floating-call svg {
    width: 21px;
    height: 21px;
  }

  .floating-whatsapp svg {
    width: 28px;
    height: 28px;
  }
}

/* Mobile */

@media (max-width: 480px) {
  .floating-contact {
    right: 14px !important;
    left: auto !important;
    bottom: calc(20px + env(safe-area-inset-bottom, 0px)) !important;
    gap: 12px;
    width: 48px;
  }

  .floating-contact a {
    width: 47px;
    height: 47px;
    min-width: 47px;
  }

  .floating-call svg {
    width: 19px;
    height: 19px;
  }

  .floating-whatsapp svg {
    width: 27px;
    height: 27px;
  }
}

/* Small Mobile */

@media (max-width: 360px) {
  .floating-contact {
    right: 10px !important;
    bottom: calc(16px + env(safe-area-inset-bottom, 0px)) !important;
    gap: 10px;
  }

  .floating-contact a {
    width: 43px;
    height: 43px;
    min-width: 43px;
  }
}

/* Accessibility */

.floating-contact a:focus-visible {
  outline: 3px solid #ffc107;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .floating-contact a {
    transition: none;
  }
}
