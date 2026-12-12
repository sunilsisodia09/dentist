import SectionHeading from "@/components/Common/SectionHeading";
const features=["Patient-first communication","Personalized treatment discussions","Modern clinical environment","Clear guidance at every step"];
export default function ClinicFeatures(){return <section className="section container"><SectionHeading eyebrow="OUR APPROACH" title="A thoughtful experience at every visit"/><div className="feature-grid">{features.map((x,i)=><div className="feature-item" key={x}><span>0{i+1}</span><h3>{x}</h3></div>)}</div></section>;}
