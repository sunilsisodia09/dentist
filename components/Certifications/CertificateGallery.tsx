import Image from "next/image";
import { certifications } from "@/data/certifications";
export default function CertificateGallery(){return <div className="certificate-grid">{certifications.map(c=><article className="certificate-card" key={c.title}><div className="certificate-image"><Image src={c.image} alt={c.title} fill sizes="(max-width:700px) 100vw, 33vw" style={{objectFit:"cover"}}/></div><h3>{c.title}</h3><p>{c.issuer}</p><span>{c.year}</span></article>)}</div>;}
