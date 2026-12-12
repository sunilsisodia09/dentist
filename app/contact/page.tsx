
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  CalendarDays,
  ArrowUpRight,
  Send,
  Stethoscope,
  Navigation,
  CheckCircle2,
  Instagram,
} from "lucide-react";
import PageHero from "@/components/Common/PageHero";
import "./Contact.css";

const PHONE = "7088677608";
const WHATSAPP = "917088677608";
const EMAIL = "bharatdentalhospital2015@gmail.com";
const MAP_URL = "https://maps.app.goo.gl/ar13vAWY767iBXR47?g_st=ic";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    treatment: "",
    date: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message = `
Hello Bharat Dental Hospital,

I would like to book an appointment.

Patient Name: ${form.name}
Phone Number: ${form.phone}
Email: ${form.email || "Not provided"}
Treatment: ${form.treatment}
Preferred Date: ${form.date || "Flexible"}
Message: ${form.message || "No additional message"}

Please contact me regarding my appointment.

Thank you.
`;

    const whatsappUrl =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact & Appointments"
        subtitle="Connect with Bharat Dental Hospital. We are here to help you achieve a healthier, more confident smile."
      />

      <main className="contact-page">

        {/* INTRO */}
        <section className="contact-intro container">
          <span className="contact-eyebrow">LET'S CONNECT</span>

          <h2>
            Your Journey To A <span>Perfect Smile</span> Starts Here.
          </h2>

          <p>
            Have a dental concern or need professional guidance?
            Contact our team to schedule your consultation.
          </p>
        </section>

        {/* CONTACT CARDS */}
        <section className="contact-cards-section container">
          <div className="contact-card">
            <div className="contact-card-icon">
              <Phone />
            </div>
            <h3>Call Our Clinic</h3>
            <p>Speak directly with our clinic team.</p>
            <a href={`tel:+91${PHONE}`}>
              +91 {PHONE} <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="contact-card contact-card-highlight">
            <div className="contact-card-icon">
              <MessageCircle />
            </div>
            <h3>WhatsApp Us</h3>
            <p>Send your questions and appointment requests.</p>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-card-icon">
              <Mail />
            </div>
            <h3>Email Us</h3>
            <p>Send us your dental enquiries.</p>
            <a href={`mailto:${EMAIL}`}>
              Send Email <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-card-icon">
              <MapPin />
            </div>
            <h3>Visit Our Clinic</h3>
            <p>Find our dental hospital in Dehradun.</p>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* FORM + INFORMATION */}
        <section className="contact-main-section">
          <div className="container contact-main-grid">

            {/* LEFT INFORMATION */}
            <div className="contact-details">

              <span className="contact-eyebrow">BOOK YOUR VISIT</span>

              <h2>
                Let's Take Care Of <span>Your Smile.</span>
              </h2>

              <p className="contact-details-description">
                Your dental health matters to us. Reach out to our
                experienced team for consultation, treatment information
                and appointment assistance.
              </p>

              <div className="contact-info-list">

                <a href={`tel:+91${PHONE}`} className="contact-info-item">
                  <div className="contact-info-icon">
                    <Phone />
                  </div>
                  <div>
                    <span>CALL US</span>
                    <h4>+91 {PHONE}</h4>
                  </div>
                  <ArrowUpRight className="contact-info-arrow" />
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-item"
                >
                  <div className="contact-info-icon whatsapp-icon">
                    <MessageCircle />
                  </div>
                  <div>
                    <span>WHATSAPP</span>
                    <h4>Chat With Our Team</h4>
                  </div>
                  <ArrowUpRight className="contact-info-arrow" />
                </a>

                <a href={`mailto:${EMAIL}`} className="contact-info-item">
                  <div className="contact-info-icon">
                    <Mail />
                  </div>
                  <div>
                    <span>EMAIL ADDRESS</span>
                    <h4>{EMAIL}</h4>
                  </div>
                  <ArrowUpRight className="contact-info-arrow" />
                </a>

                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-item"
                >
                  <div className="contact-info-icon">
                    <MapPin />
                  </div>
                  <div>
                    <span>CLINIC LOCATION</span>
                    <h4>Bharat Dental Hospital, Dehradun</h4>
                  </div>
                  <ArrowUpRight className="contact-info-arrow" />
                </a>

              </div>

              <div className="contact-doctor-box">
                <div className="contact-doctor-icon">
                  <Stethoscope />
                </div>
                <div>
                  <span>PROFESSIONAL DENTAL CARE</span>
                  <h3>Experienced Dental Team</h3>
                  <p>BDS, PGCOI (Korea)</p>
                </div>
              </div>

              <div className="contact-direct-actions">
                <a
                  href={`tel:+91${PHONE}`}
                  className="contact-call-button"
                >
                  <Phone size={18} /> Call Now
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-button"
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>

            </div>

            {/* APPOINTMENT FORM */}
            <div className="appointment-box">

              <div className="appointment-heading">
                <div>
                  <span className="contact-eyebrow">
                    APPOINTMENT REQUEST
                  </span>
                  <h2>Book Your Appointment</h2>
                  <p>Fill in your details and our team will assist you.</p>
                </div>

                <div className="appointment-heading-icon">
                  <CalendarDays />
                </div>
              </div>

              {submitted ? (
                <div className="appointment-success">
                  <CheckCircle2 size={52} />
                  <h3>Appointment Request Prepared!</h3>
                  <p>
                    Your WhatsApp message has been opened. Please send
                    the message there to complete your appointment request.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form
                  className="appointment-form"
                  onSubmit={handleSubmit}
                >

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter phone number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="treatment">
                        Select Treatment *
                      </label>
                      <select
                        id="treatment"
                        name="treatment"
                        value={form.treatment}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Choose treatment</option>
                        <option value="General Dental Consultation">
                          General Dental Consultation
                        </option>
                        <option value="Teeth Cleaning">
                          Teeth Cleaning
                        </option>
                        <option value="Root Canal Treatment">
                          Root Canal Treatment
                        </option>
                        <option value="Dental Implants">
                          Dental Implants
                        </option>
                        <option value="Braces & Orthodontics">
                          Braces & Orthodontics
                        </option>
                        <option value="Smile Designing">
                          Smile Designing
                        </option>
                        <option value="Teeth Whitening">
                          Teeth Whitening
                        </option>
                        <option value="Other Dental Treatment">
                          Other Treatment
                        </option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="date">Preferred Date</label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={new Date().toLocaleDateString("en-CA")}
                        value={form.date}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your dental concern..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="appointment-submit">
                    Send Appointment Request
                    <Send size={18} />
                  </button>

                  <p className="form-privacy">
                    <CheckCircle2 size={14} />
                    Your information will be shared with the clinic
                    through WhatsApp when you submit.
                  </p>

                </form>
              )}
            </div>

          </div>
        </section>

        {/* MAP SECTION */}
        <section className="contact-map-section">
          <div className="container">

            <div className="contact-map-heading">
              <div>
                <span className="contact-eyebrow">FIND OUR CLINIC</span>
                <h2>Visit Bharat Dental Hospital</h2>
                <p>
                  We look forward to welcoming you to our clinic in Dehradun.
                </p>
              </div>

              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="map-direction-button"
              >
                <Navigation size={17} />
                Get Directions
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="contact-map-frame">
              <iframe
                title="Bharat Dental Hospital Dehradun Location"
                src="https://maps.google.com/maps?q=Bharat%20Dental%20Hospital%2C%20Dehradun&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="contact-final-cta">
          <div className="container">
            <span>BHARAT DENTAL HOSPITAL</span>
            <h2>Have Questions About Your Dental Health?</h2>
            <p>
              Our team is ready to help you with your dental concerns
              and appointment enquiries.
            </p>

            <div className="contact-final-actions">
              <a href={`tel:+91${PHONE}`}>
                <Phone size={18} /> Call Our Clinic
              </a>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} /> Chat On WhatsApp
              </a>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
