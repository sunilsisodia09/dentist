
import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import SectionHeading from "@/components/Common/SectionHeading";
import "./PatientReviews.css";

const patientVideos = [
  {
    name: "Patient Story 01",
    treatment: "Invisalign Treatment",
    video: "/videos/patient-1.mp4",
    poster: "/images/reviews/patient-1.webp",
  },
  {
    name: "Patient Story 02",
    treatment: "Smile Transformation",
    video: "/videos/patient-2.mp4",
    poster: "/images/reviews/patient-2.webp",
  },
  {
    name: "Patient Story 03",
    treatment: "Dental Care Experience",
    video: "/videos/patient-3.mp4",
    poster: "/images/reviews/patient-3.webp",
  },
];

export default function PatientReviews() {
  return (
    <section className="section patient-reviews">
      <div className="container">
        <SectionHeading
          eyebrow="PATIENT EXPERIENCES"
          title="Real Stories, Confident Smiles"
          text="Hear directly from our patients about their treatment journeys and experiences."
        />

        <div className="review-grid">
          {patientVideos.map((patient) => (
            <article className="review-card" key={patient.name}>
              <div className="review-video">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  poster={patient.poster}
                >
                  <source src={patient.video} type="video/mp4" />
                  Your browser does not support video playback.
                </video>

                <span className="video-label">
                  <PlayCircle size={15} />
                  Patient Story
                </span>
              </div>

              <div className="review-info">
                <span className="review-treatment">
                  {patient.treatment}
                </span>

                <h3>{patient.name}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="center-action">
          <Link className="text-link" href="/client-speaks">
            View All Patient Stories
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
