
import Image from "next/image";
import PageHero from "@/components/Common/PageHero";
import "./ClientSpeaks.css";

const videoTestimonials = [
  {
    name: "Patient Experience",
    description: "A patient's journey towards a confident smile.",
    video: "/videos/testimonials/patient-1.mp4",
    poster: "/images/client-speaks/video-1.jpg",
  },
  {
    name: "Smile Transformation",
    description: "Real experience with our dental treatment.",
    video: "/videos/testimonials/patient-2.mp4",
    poster: "/images/client-speaks/video-2.jpg",
  },
  {
    name: "Happy Patient",
    description: "Sharing an amazing experience with our doctor.",
    video: "/videos/testimonials/patient-3.mp4",
    poster: "/images/client-speaks/video-3.jpg",
  },
];

const voiceTestimonials = [
  {
    name: "Patient Voice Note 01",
    description: "Feedback about the treatment and overall experience.",
    audio: "/audio/testimonials/voice-1.mp3",
  },
  {
    name: "Patient Voice Note 02",
    description: "A personal message from one of our happy patients.",
    audio: "/audio/testimonials/voice-2.mp3",
  },
  {
    name: "Patient Voice Note 03",
    description: "A wonderful experience shared in their own words.",
    audio: "/audio/testimonials/voice-3.mp3",
  },
];

const patientGallery = [
  {
    image: "/images/client-speaks/group-1.jpg",
    title: "Happy Moments With Patients",
  },
  {
    image: "/images/client-speaks/group-2.jpg",
    title: "Doctor & Patient Moments",
  },
  {
    image: "/images/client-speaks/group-3.jpg",
    title: "Our Dental Family",
  },
  {
    image: "/images/client-speaks/group-4.jpg",
    title: "Smile Together",
  },
  {
    image: "/images/client-speaks/group-5.jpg",
    title: "Patient Appreciation",
  },
  {
    image: "/images/client-speaks/group-6.jpg",
    title: "Memorable Moments",
  },
];

export default function ClientSpeaksPage() {
  return (
    <>
      <PageHero
        title="Client Speaks"
        subtitle="Real stories, genuine experiences and beautiful smiles shared by our happy patients."
      />

      <main className="client-speaks-page">

        {/* INTRO */}
        <section className="cs-intro container">
          <span className="cs-eyebrow">PATIENT EXPERIENCES</span>
          <h2>
            Their Words. <span>Our Motivation.</span>
          </h2>
          <p>
            Every smile tells a story. Explore real experiences, personal
            messages and memorable moments shared by our patients.
          </p>
        </section>

        {/* VIDEO TESTIMONIALS */}
        <section className="cs-video-section">
          <div className="container">

            <div className="cs-section-heading">
              <div>
                <span className="cs-eyebrow">WATCH THEIR STORIES</span>
                <h2>Video Testimonials</h2>
                <p>Real patients sharing their smile journeys.</p>
              </div>
              <span className="cs-heading-icon">▶</span>
            </div>

            <div className="cs-video-grid">
              {videoTestimonials.map((item, index) => (
                <article className="cs-video-card" key={item.name}>
                  <div className="cs-video-frame">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={item.poster}
                    >
                      <source src={item.video} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                    <span className="cs-video-number">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="cs-card-content">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* VOICE NOTES */}
        <section className="cs-audio-section">
          <div className="container">

            <div className="cs-section-heading">
              <div>
                <span className="cs-eyebrow">LISTEN TO OUR PATIENTS</span>
                <h2>Patient Voice Notes</h2>
                <p>Heartfelt messages and feedback from our patients.</p>
              </div>
              <span className="cs-heading-icon">♫</span>
            </div>

            <div className="cs-audio-grid">
              {voiceTestimonials.map((item, index) => (
                <article className="cs-audio-card" key={item.name}>
                  <div className="cs-audio-top">
                    <div className="cs-audio-icon">♫</div>
                    <span>VOICE NOTE 0{index + 1}</span>
                  </div>

                  <h3>{item.name}</h3>
                  <p>{item.description}</p>

                  <audio controls preload="metadata">
                    <source src={item.audio} type="audio/mpeg" />
                    Your browser does not support audio playback.
                  </audio>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* PATIENT & DOCTOR GALLERY */}
        <section className="cs-gallery-section">
          <div className="container">

            <div className="cs-gallery-heading">
              <span className="cs-eyebrow">MOMENTS THAT MATTER</span>
              <h2>
                Smiles, Memories & <span>Togetherness</span>
              </h2>
              <p>
                A glimpse of the special moments shared by our doctors,
                team and wonderful patients.
              </p>
            </div>

            <div className="cs-gallery-grid">
              {patientGallery.map((item, index) => (
                <div
                  className={`cs-gallery-item cs-gallery-item-${index + 1}`}
                  key={item.image}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  />

                  <div className="cs-gallery-overlay">
                    <h3>{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="cs-bottom-cta">
          <div className="container">
            <span>YOUR SMILE STORY STARTS HERE</span>
            <h2>Ready to Create Your Own Smile Story?</h2>
            <p>
              Join our happy patients and take the first step towards
              a healthier, more confident smile.
            </p>
            <a href="/contact" className="cs-cta-button">
              Book Your Consultation <span>↗</span>
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
