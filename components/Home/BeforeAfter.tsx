"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/Common/SectionHeading";

export default function BeforeAfter() {
 const [position,setPosition]=useState(50);
 return <section className="section container"><SectionHeading eyebrow="SMILE TRANSFORMATIONS" title="Invisalign aligner: before & after smiles" text="Explore illustrative treatment imagery. Individual results and treatment duration vary."/><div className="before-after-wrap"><div className="before-after-image"><Image src="/images/home/after-smile.jpg" alt="Illustrative smile after treatment" fill sizes="(max-width: 800px) 100vw, 800px" style={{objectFit:"cover"}}/><div className="before-layer" style={{clipPath:`inset(0 ${100-position}% 0 0)`}}><Image src="/images/home/before-smile.jpg" alt="Illustrative smile before treatment" fill sizes="(max-width: 800px) 100vw, 800px" style={{objectFit:"cover"}}/></div><span className="ba-label ba-before">BEFORE</span><span className="ba-label ba-after">AFTER</span><div className="ba-divider" style={{left:`${position}%`}}/></div><input aria-label="Compare before and after images" className="ba-range" type="range" min="0" max="100" value={position} onChange={e=>setPosition(Number(e.target.value))}/></div></section>;
}
