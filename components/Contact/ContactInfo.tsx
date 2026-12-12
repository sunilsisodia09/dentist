import { Mail, MapPin, Phone, Clock3 } from "lucide-react";
import { clinic } from "@/data/clinic";
export default function ContactInfo(){return <div className="contact-info-grid"><div><Phone/><h3>Call us</h3><a href={`tel:${clinic.phone}`}>{clinic.phone}</a></div><div><Mail/><h3>Email</h3><a href={`mailto:${clinic.email}`}>{clinic.email}</a></div><div><MapPin/><h3>Visit</h3><p>{clinic.address}</p></div><div><Clock3/><h3>Clinic hours</h3><p>{clinic.hours}</p></div></div>;}
