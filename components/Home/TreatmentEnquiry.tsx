import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export default function TreatmentEnquiry(){return <section className="enquiry-band"><div className="container enquiry-inner"><div><span className="eyebrow">LET'S TALK ABOUT YOUR SMILE</span><h2>How can we help you today?</h2><p>Tell us what you would like to improve. Our team can help you take the next step.</p></div><Link href="/contact" className="button button-light">Book an appointment <ArrowUpRight size={17}/></Link></div></section>;}
