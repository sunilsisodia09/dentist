import { Star } from "lucide-react";
type Props={name:string;treatment:string;quote:string;rating:number};
export default function TestimonialCard({name,treatment,quote,rating}:Props){return <article className="review-card"><div className="stars">{Array.from({length:rating}).map((_,i)=><Star key={i} size={15} fill="currentColor"/>)}</div><p>“{quote}”</p><b>{name}</b><span>{treatment}</span></article>;}
