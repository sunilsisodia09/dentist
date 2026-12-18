import { testimonials } from "@/data/testimonials";
import TestimonialCard from "./TestimonialCard";
export default function TestimonialSlider(){return <div className="review-grid">{testimonials.map(item=><TestimonialCard key={item.name} {...item}/>)}</div>;}
