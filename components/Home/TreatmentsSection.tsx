import Link from "next/link";
import { ArrowUpRight, Smile, Sparkles, ShieldCheck, Heart, AlignCenter, Activity } from "lucide-react";
import SectionHeading from "@/components/Common/SectionHeading";
import { treatments } from "@/data/treatments";
const icons=[Smile,Activity,Sparkles,AlignCenter,Heart,ShieldCheck];
export default function TreatmentsSection(){return <section className="section container"><SectionHeading eyebrow="CARE FOR EVERY SMILE" title="Treatments at our dental clinic" text="Explore some of the services you can discuss with your dental care team."/><div className="treatment-grid">{treatments.map((t,i)=>{const Icon=icons[i];return <article className="treatment-card" key={t.title}><div className="treatment-icon"><Icon size={24}/></div><h3>{t.title}</h3><p>{t.text}</p><Link href="/contact">Enquire <ArrowUpRight size={15}/></Link></article>})}</div></section>;}
