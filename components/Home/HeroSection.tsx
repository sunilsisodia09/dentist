
"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-inner container">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={15} />
            MODERN DENTAL CARE
          </span>

          <h1>
            When it comes to perfect smiles,{" "}
            <em>Invisalign</em> is a clear choice.
          </h1>

          <p>
            Thoughtful dental care, personalized treatment
            planning and a comfortable experience at every
            step of your smile journey.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="button button-dark">
              Book a Consultation
              <ArrowUpRight size={18} />
            </Link>

            <Link href="/about" className="text-link">
              Discover Our Clinic
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hero-trust">
            <span>
              <ShieldCheck size={18} />
              Patient-first approach
            </span>
            <span>
              <Sparkles size={18} />
              Personalized care
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-ring" />

          <video
            className="hero-tooth-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src="/videos/tooth-3d.mp4" type="video/mp4" />
            Your browser does not support video.
          </video>

          <div className="hero-note">
            <b>Smile confidently</b>
            <span>Care designed around you</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom container">
        <span>PERSONALIZED DENTAL CARE</span>
        <span>HEALTHY SMILES START HERE ↓</span>
      </div>
    </section>
  );
}
