
import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Award,
  Stethoscope,
  HeartHandshake,
  ShieldCheck,
  Microscope,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Phone,
  MessageCircle,
  BookOpen,
  Target,
  Eye,
  Users,
} from "lucide-react";

import PageHero from "@/components/Common/PageHero";
import "./About.css";

const doctorQualifications = [
  {
    title: "Bachelor of Dental Surgery",
    short: "BDS",
    description:
      "Professional dental education and clinical foundation in dentistry.",
    icon: GraduationCap,
  },
  {
    title: "Postgraduate Clinical Training",
    short: "PGCOI (Korea)",
    description:
      "Additional professional training. Display the credential after verifying its full official name.",
    icon: Award,
  },
];

const expertise = [
  "General Dental Consultation",
  "Invisalign & Clear Aligners",
  "Smile Designing",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Dental Implants",
  "Braces & Orthodontics",
  "Preventive Dental Care",
];

const facilities = [
  {
    icon: Microscope,
    title: "Modern Dental Technology",
    description:
      "Modern dental equipment and treatment techniques to support quality dental care.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Sterilization",
    description:
      "Emphasis on cleanliness, infection control and proper sterilization procedures.",
  },
  {
    icon: HeartHandshake,
    title: "Patient-Centered Care",
    description:
      "Personalized consultations and attention to every patient's dental concerns.",
  },
  {
    icon: Sparkles,
    title: "Smile-Focused Treatments",
    description:
      "Dental care focused on oral health, function and smile aesthetics.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our Clinic"
        subtitle="Discover our approach to modern dentistry, personalized treatments and patient-focused dental care."
      />

      <main className="about-page">

        {/* INTRODUCTION */}

        <section className="about-intro-section">
          <div className="container about-intro-grid">

            <div className="about-intro-content">
              <span className="about-eyebrow">
                WELCOME TO BHARAT DENTAL HOSPITAL
              </span>

              <h2>
                Creating Healthy Smiles With
                <span> Care & Confidence.</span>
              </h2>

              <p>
                At Bharat Dental Hospital, we believe that a healthy
                smile plays an important role in overall well-being
                and confidence.
              </p>

              <p>
                Our approach focuses on understanding each patient's
                dental needs, providing personalized consultations
                and recommending suitable treatment options.
              </p>

              <p>
                From preventive dental care to smile enhancement,
                our aim is to make every patient's dental experience
                comfortable, informed and positive.
              </p>

              <div className="about-intro-points">
                <div>
                  <CheckCircle2 />
                  Personalized Dental Care
                </div>
                <div>
                  <CheckCircle2 />
                  Patient-Focused Approach
                </div>
                <div>
                  <CheckCircle2 />
                  Modern Treatment Techniques
                </div>
                <div>
                  <CheckCircle2 />
                  Focus On Oral Health
                </div>
              </div>

              <Link href="/contact" className="about-primary-button">
                Book Consultation <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="about-intro-image">
              <Image
                src="/images/about/clinic.jpg"
                alt="Bharat Dental Hospital clinic"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <div className="about-image-caption">
                <span>
                  <Stethoscope />
                </span>
                <div>
                  <strong>Bharat Dental Hospital</strong>
                  <small>Your Smile, Our Priority</small>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* DOCTOR PROFILE */}

        <section className="about-doctor-section">
          <div className="container">

            <div className="about-section-heading">
              <span className="about-eyebrow">MEET YOUR DENTIST</span>
              <h2>
                Professional Care.
                <span> Personal Attention.</span>
              </h2>
              <p>
                Get to know the dental professional behind
                Bharat Dental Hospital.
              </p>
            </div>

            <div className="about-doctor-grid">

              <div className="about-doctor-photo">
                <Image
                  src="/images/about/doctor.jpg"
                  alt="Bharat Dental Hospital doctor"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                />

                <div className="doctor-photo-label">
                  <span>BHARAT DENTAL HOSPITAL</span>
                  <strong>Dedicated To Better Smiles</strong>
                </div>
              </div>

              <div className="about-doctor-content">

                <span className="about-eyebrow">
                  OUR DENTAL PROFESSIONAL
                </span>

                <h2>Dr. [Doctor's Full Name]</h2>

                <span className="doctor-designation">
                  Dental Surgeon
                </span>

                <p>
                  At Bharat Dental Hospital, our doctor believes
                  in combining professional dental knowledge
                  with a caring and patient-focused approach.
                </p>

                <p>
                  With a BDS qualification and additional
                  professional training in PGCOI (Korea),
                  the focus is on understanding patients'
                  concerns and helping them make informed
                  decisions about their dental health.
                </p>

                <p>
                  Every consultation is an opportunity to
                  understand individual needs and discuss
                  suitable treatment options.
                </p>

                <div className="doctor-qualification-list">
                  {doctorQualifications.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        className="doctor-qualification-item"
                        key={item.short}
                      >
                        <div className="doctor-qualification-icon">
                          <Icon />
                        </div>

                        <div>
                          <strong>{item.title}</strong>
                          <span>{item.short}</span>
                          <p>{item.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <Link
                  href="/contact"
                  className="about-text-link"
                >
                  Consult Our Doctor <ArrowUpRight size={17} />
                </Link>

              </div>
            </div>

          </div>
        </section>

        {/* EDUCATION */}

        <section className="about-education-section">
          <div className="container">

            <div className="about-section-heading">
              <span className="about-eyebrow">
                EDUCATION & PROFESSIONAL DEVELOPMENT
              </span>
              <h2>
                Knowledge That Builds
                <span> Better Care.</span>
              </h2>
              <p>
                Professional education and continued learning
                form an important part of quality dental care.
              </p>
            </div>

            <div className="about-education-grid">

              <div className="about-education-card">
                <div className="education-card-icon">
                  <GraduationCap />
                </div>

                <span>ACADEMIC QUALIFICATION</span>
                <h3>Bachelor of Dental Surgery</h3>
                <strong>BDS</strong>

                <p>
                  Foundational professional qualification in
                  dentistry and oral healthcare.
                </p>
              </div>

              <div className="about-education-card">
                <div className="education-card-icon">
                  <Award />
                </div>

                <span>ADDITIONAL TRAINING</span>
                <h3>PGCOI (Korea)</h3>
                <strong>Professional Training</strong>

                <p>
                  Additional postgraduate training. The full
                  official credential and institution should
                  be verified before publication.
                </p>
              </div>

              <div className="about-education-card">
                <div className="education-card-icon">
                  <BookOpen />
                </div>

                <span>CONTINUOUS LEARNING</span>
                <h3>Professional Development</h3>
                <strong>Ongoing Education</strong>

                <p>
                  Keeping professional knowledge updated
                  through verified courses and learning
                  opportunities.
                </p>
              </div>

            </div>

            <p className="about-education-note">
              Note: Add university names, graduation years and
              certificate images after verifying the original documents.
            </p>

          </div>
        </section>

        {/* SPECIALIZATIONS */}

        <section className="about-expertise-section">
          <div className="container">

            <div className="about-section-heading">
              <span className="about-eyebrow">
                DENTAL SERVICES & EXPERTISE
              </span>

              <h2>
                Complete Dental Care For
                <span> Every Smile.</span>
              </h2>

              <p>
                Explore the dental treatments and services
                available at our clinic.
              </p>
            </div>

            <div className="about-expertise-grid">
              {expertise.map((item, index) => (
                <div className="about-expertise-card" key={item}>
                  <span>0{index + 1}</span>
                  <div className="expertise-check">
                    <CheckCircle2 />
                  </div>
                  <h3>{item}</h3>
                  <ArrowUpRight className="expertise-arrow" />
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CLINIC FACILITIES */}

        <section className="about-facilities-section">
          <div className="container">

            <div className="about-section-heading">
              <span className="about-eyebrow">
                WHY CHOOSE OUR CLINIC
              </span>

              <h2>
                A Better Experience
                <span> At Every Visit.</span>
              </h2>

              <p>
                We focus on creating a welcoming environment
                where patients can feel comfortable and informed.
              </p>
            </div>

            <div className="about-facilities-grid">
              {facilities.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="about-facility-card" key={item.title}>
                    <div className="facility-icon">
                      <Icon />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* MISSION AND VISION */}

        <section className="about-mission-section">
          <div className="container about-mission-grid">

            <div className="about-mission-card">
              <div className="mission-icon">
                <Target />
              </div>

              <span>OUR MISSION</span>

              <h2>Better Dental Health For Everyone.</h2>

              <p>
                Our mission is to provide patient-focused
                dental care, promote oral health awareness
                and help individuals make informed choices
                about their dental treatment.
              </p>
            </div>

            <div className="about-mission-card mission-vision-card">
              <div className="mission-icon">
                <Eye />
              </div>

              <span>OUR VISION</span>

              <h2>Building Healthier, Happier Smiles.</h2>

              <p>
                Our vision is to create a trusted dental
                care experience where professional knowledge,
                personalized attention and patient comfort
                come together.
              </p>
            </div>

          </div>
        </section>

        {/* PATIENT CARE */}

        <section className="about-patient-section">
          <div className="container about-patient-grid">

            <div className="about-patient-image">
              <Image
                src="/images/about/patient-care.jpg"
                alt="Dentist providing patient-focused dental care"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="about-patient-content">
              <span className="about-eyebrow">
                OUR PROMISE TO PATIENTS
              </span>

              <h2>
                Your Comfort Is
                <span> Our Priority.</span>
              </h2>

              <p>
                We understand that every patient has different
                dental needs. That is why we believe in listening,
                explaining and discussing treatment options
                before proceeding.
              </p>

              <div className="patient-points">
                <div>
                  <Users />
                  <span>Individual Attention</span>
                </div>

                <div>
                  <HeartHandshake />
                  <span>Friendly Patient Support</span>
                </div>

                <div>
                  <ShieldCheck />
                  <span>Hygiene Conscious Care</span>
                </div>

                <div>
                  <CheckCircle2 />
                  <span>Clear Treatment Guidance</span>
                </div>
              </div>

              <Link href="/contact" className="about-primary-button">
                Schedule Your Visit <ArrowUpRight size={18} />
              </Link>
            </div>

          </div>
        </section>

        {/* DOCTOR / CLINIC GALLERY */}

        <section className="about-gallery-section">
          <div className="container">

            <div className="about-section-heading">
              <span className="about-eyebrow">INSIDE OUR CLINIC</span>
              <h2>
                Moments From
                <span> Our Dental Practice.</span>
              </h2>
            </div>

            <div className="about-gallery-grid">
              {[
                {
                  src: "/images/about/gallery-1.jpg",
                  title: "Our Dental Clinic",
                },
                {
                  src: "/images/about/gallery-2.jpg",
                  title: "Doctor At Work",
                },
                {
                  src: "/images/about/gallery-3.jpg",
                  title: "Our Dental Team",
                },
              ].map((item) => (
                <div className="about-gallery-item" key={item.src}>
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />

                  <div>
                    <h3>{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* FINAL CTA */}

        <section className="about-final-section">
          <div className="container">

            <span>BHARAT DENTAL HOSPITAL</span>

            <h2>
              Let Us Help You Smile With Confidence.
            </h2>

            <p>
              Take the first step towards better oral health.
              Connect with our dental team and book your consultation.
            </p>

            <div className="about-final-actions">

              <Link href="/contact">
                Book An Appointment <ArrowUpRight size={18} />
              </Link>

              <a href="tel:+917088677608">
                <Phone size={18} /> Call Us
              </a>

              <a
                href="https://wa.me/917088677608"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} /> WhatsApp
              </a>

            </div>

          </div>
        </section>

      </main>
    </>
  );
}
