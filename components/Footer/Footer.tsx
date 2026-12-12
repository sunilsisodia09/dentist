
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  MapPinned,
  ShieldCheck,
  GraduationCap,
  Stethoscope,
} from "lucide-react";

import { clinic } from "@/data/clinic";
import { navigation } from "@/data/navigation";
import "./Footer.css";

const phone = "7088677608";
const email = "bharatdentalhospital2015@gmail.com";
const whatsapp = "917088677608";
const googleProfile =
  "https://maps.app.goo.gl/ar13vAWY767iBXR47?g_st=ic";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top container">

        <div className="footer-main">
          <Link href="/" className="footer-logo">
            <Image
             src="/images/logo/log.jpeg"
              alt="Bharat Dental Hospital Logo"
              width={190}
              height={90}
              className="footer-logo-img"
            />
          </Link>

          <h3>Super Speciality Dental Care in Dehradun</h3>

          <p className="footer-description">
            Providing quality dental care with experienced
            specialists, advanced treatment and a personalized
            approach to every smile.
          </p>

          <div className="footer-actions">
            <a href={`tel:${phone}`} className="footer-call">
              <Phone size={17} />
              Call Us
            </a>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>

          <div className="footer-nav">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-column footer-contact">
          <h4>Get In Touch</h4>

          <a href={`tel:${phone}`} className="footer-contact-item">
            <Phone size={18} />
            <span>
              <small>Call / WhatsApp</small>
              +91 {phone}
            </span>
          </a>

          <a href={`mailto:${email}`} className="footer-contact-item">
            <Mail size={18} />
            <span>
              <small>Email Us</small>
              {email}
            </span>
          </a>

          <div className="footer-contact-item">
            <MapPin size={19} />
            <span>
              <small>Visit Our Clinic</small>
              {clinic.address}
            </span>
          </div>

          <a
            href={googleProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-map-link"
          >
            View Google Business Profile
            <MapPinned size={16} />
          </a>
        </div>
      </div>

      <div className="footer-highlights">
        <div>
          <ShieldCheck size={20} />
          <span>Trusted Since 2015</span>
        </div>

        <div>
          <GraduationCap size={21} />
          <span>BDS · PGCOI (Korea)</span>
        </div>

        <div>
          <Stethoscope size={20} />
          <span>Experienced & Specialist Team of Doctors</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} Bharat Dental Hospital.
            All rights reserved.
          </p>

          <span>Designed for confident smiles.</span>
        </div>
      </div>
    </footer>
  );
}
