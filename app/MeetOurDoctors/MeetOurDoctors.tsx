
import {
  Award,
  GraduationCap,
  Stethoscope,
  ArrowUpRight,
  ShieldCheck,
  HeartPulse,
} from "lucide-react";
import Link from "next/link";
import "./MeetOurDoctors.css";

const specialists = [
  {
    name: "Dr. Arjun Vedvyas",
    role: "ORTHODONTIST",
    qualification: "MDS – Orthodontics",
    experience: "15+ years of experience",
    description:
      "Braces and clear aligner specialist, including orthodontic alignment and bite correction.",
    initials: "AV",
  },
  {
    name: "Dr. Abhinav Jain",
    role: "ORAL & MAXILLOFACIAL SURGEON",
    qualification: "MDS – Oral & Maxillofacial Surgery",
    experience: "15+ years of experience",
    description:
      "Wisdom tooth removal, surgical tooth extractions and minor oral surgeries.",
    initials: "AJ",
  },
  {
    name: "Dr. Abhishek Sharma",
    role: "PROSTHODONTIST",
    qualification: "MDS – Prosthodontics",
    experience: "15+ years of experience",
    description:
      "Crowns and bridges, fixed and removable dental prostheses, and full-mouth rehabilitation.",
    initials: "AS",
  },
  {
    name: "Dr. Prerna Sinha",
    role: "ORTHODONTIST",
    qualification: "MDS – Orthodontics",
    experience: "12+ years of experience",
    description:
      "Orthodontic care and smile-focused treatment planning.",
    initials: "PS",
  },
  {
    name: "Dr. Soumya",
    role: "ENDODONTIST",
    qualification: "MDS – Endodontics",
    experience: "Specialist Dental Care",
    description:
      "Special interest in single-sitting root canal treatment and endodontic care.",
    initials: "DS",
  },
];

export default function MeetOurDoctors() {
  return (
    <section className="meet-doctors-section">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="meet-doctors-heading">
          <span className="about-eyebrow">
            BHARAT DENTAL HOSPITAL
          </span>

          <h2>
            Meet Our <span>Doctors</span>
          </h2>

          <p>
            Experienced clinicians. Specialist-led care.
            A commitment to healthier smiles.
          </p>
        </div>

        {/* LEAD DENTIST */}
        <div className="lead-doctor-card">

          <div className="lead-doctor-visual">
            <div className="lead-doctor-avatar">
              <Stethoscope size={70} />
              <span>LEAD DENTIST</span>
            </div>

            <div className="lead-doctor-experience">
              <Award size={23} />
              <div>
                <strong>12+ Years</strong>
                <small>Clinical Experience</small>
              </div>
            </div>
          </div>

          <div className="lead-doctor-content">

            <span className="lead-doctor-tag">
              <ShieldCheck size={17} />
              LEAD DENTIST
            </span>

            <h3>Dr. Irfan Mohd.</h3>

            <div className="lead-doctor-qualification">
              <GraduationCap size={20} />
              BDS, PGCOI (Korea)
            </div>

            <span className="lead-doctor-experience-text">
              12+ years of clinical experience
            </span>

            <p>
              Dr. Irfan is the Lead Dentist at Bharat Dental
              Hospital, bringing over 12 years of clinical
              experience. His professional focus includes
              dental implantology, Invisalign treatment
              and smile design.
            </p>

            <div className="invisalign-provider">
              <ShieldCheck size={20} />
              <span>Authorized Invisalign Provider</span>
            </div>

            <div className="lead-doctor-specialties">
              <span>Dental Implantology</span>
              <span>Invisalign Treatment</span>
              <span>Smile Design</span>
            </div>

            <Link
              href="/contact"
              className="meet-doctor-button"
            >
              Book Consultation
              <ArrowUpRight size={19} />
            </Link>

          </div>
        </div>

        {/* SPECIALIST DOCTORS */}
        <div className="specialist-heading">
          <span className="about-eyebrow">
            OUR MEDICAL TEAM
          </span>

          <h2>
            Our Specialist <span>Doctors</span>
          </h2>

          <p>
            Focused expertise and postgraduate qualifications
            across different areas of dentistry.
          </p>
        </div>

        <div className="specialist-doctors-grid">
          {specialists.map((doctor, index) => (
            <article
              className="specialist-doctor-card"
              key={doctor.name}
            >
              <div className="specialist-card-top">
                <span className="specialist-number">
                  0{index + 1}
                </span>

                <div className="specialist-doctor-avatar">
                  {doctor.initials}
                </div>

                <span className="specialist-role">
                  {doctor.role}
                </span>
              </div>

              <div className="specialist-card-content">

                <h3>{doctor.name}</h3>

                <div className="specialist-qualification">
                  <GraduationCap size={17} />
                  {doctor.qualification}
                </div>

                <div className="specialist-experience">
                  <Award size={17} />
                  {doctor.experience}
                </div>

                <p>{doctor.description}</p>

                <div className="specialist-card-footer">
                  <span>
                    <HeartPulse size={17} />
                    Specialist Care
                  </span>

                  <Link
                    href="/contact"
                    aria-label={`Book consultation with ${doctor.name}`}
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* SPECIALIST CARE CTA */}
        <div className="specialist-care-banner">

          <div className="specialist-care-icon">
            <Stethoscope size={36} />
          </div>

          <div className="specialist-care-content">
            <span>BHARAT DENTAL HOSPITAL</span>

            <h2>
              Specialist-Led Dental Care Under One Roof
            </h2>

            <p>
              At Bharat Dental Hospital, patients can access
              a range of dental treatments supported by
              clinicians with focused postgraduate training
              and extensive clinical experience.
              Treatment recommendations are based on
              individual assessment and clinical need.
            </p>
          </div>

          <Link href="/contact">
            Get In Touch
            <ArrowUpRight size={19} />
          </Link>

        </div>

      </div>
    </section>
  );
}
