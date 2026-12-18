
import SectionHeading from "@/components/Common/SectionHeading";
import { CheckCircle2, Sparkles } from "lucide-react";
import "./AlignerComparison.css";

const comparisons = [
  {
    title: "Invisalign Treatment",
    tag: "BRANDED ALIGNER SYSTEM",
    description:
      "A branded clear aligner system planned and monitored by a trained dental provider.",
    features: [
      "Personalised digital treatment planning",
      "Custom-made clear aligners",
      "Provider-guided treatment monitoring",
    ],
    featured: true,
  },
  {
    title: "Other Clear Aligners",
    tag: "ALTERNATIVE ALIGNER OPTIONS",
    description:
      "Clear aligner options from other providers, with features and protocols that vary by brand.",
    features: [
      "Different aligner materials and designs",
      "Treatment protocols vary by provider",
      "Monitoring and support depend on the system",
    ],
    featured: false,
  },
];

export default function AlignerComparison() {
  return (
    <section className="section pale-section aligner-comparison">
      <div className="container">
        <SectionHeading
          eyebrow="MAKE AN INFORMED CHOICE"
          title="Invisalign vs. Other Clear Aligners"
          text="Explore the differences between aligner systems and discuss the right treatment approach with your dental professional."
        />

        <div className="compare-grid">
          {comparisons.map((item) => (
            <article
              className={`compare-card ${item.featured ? "featured" : ""}`}
              key={item.title}
            >
              <div className="compare-card-top">
                <span className="compare-tag">{item.tag}</span>

                {item.featured && (
                  <span className="compare-icon">
                    <Sparkles size={19} />
                  </span>
                )}
              </div>

              <h3>{item.title}</h3>

              <p className="compare-description">
                {item.description}
              </p>

              <div className="compare-divider" />

              <ul className="compare-features">
                {item.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="fine-print">
          Treatment suitability depends on an individual clinical
          assessment. Features vary by aligner brand and provider.
          This information is educational and is not a substitute
          for professional dental advice.
        </p>
      </div>
    </section>
  );
}
