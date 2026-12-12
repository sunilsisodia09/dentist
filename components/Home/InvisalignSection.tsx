import Image from "next/image";
import Button from "@/components/Common/Button";

export default function InvisalignSection() { return <section className="section container split-section"><div className="image-panel"><Image src="/images/home/invisalign-treatment.jpg" alt="Clear aligner treatment" width={720} height={600}/><span className="image-caption">A considered approach to your smile</span></div><div><span className="eyebrow">CLEAR ALIGNER CARE</span><h2>We treat a wide range of misaligned teeth with clear aligner solutions.</h2><p>Every smile is different. A dental professional can assess your teeth, bite and goals to help you understand which treatment options may be appropriate.</p><Button href="/contact">Explore your options</Button></div></section>; }
