import Link from "next/link";
import { listContent, type CMSItem } from "@/lib/cms-store";
import "./cms-sections.css";

function value(item: CMSItem, key: string, fallback = "") {
  const result = item[key];
  return typeof result === "string" ? result : fallback;
}

function ContentImage({ src, alt }: { src: string; alt: string }) {
  if (!src) return <div className="cms-image-placeholder">Smile Dental</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" />;
}

export default async function CMSSections() {
  const [testimonials, doctors, gallery, blogs, videos, faqs, homepage] = await Promise.all([
    listContent("testimonials"), listContent("doctors"), listContent("gallery"),
    listContent("blogs"), listContent("videos"), listContent("faqs"), listContent("homepage"),
  ]);
  const published = (items: CMSItem[]) => items.filter((item) => item.status !== "draft");
  const reviews = published(testimonials);
  const team = published(doctors);
  const photos = published(gallery);
  const articles = published(blogs);
  const clips = published(videos);
  const questions = published(faqs);
  const blocks = published(homepage);

  if (![reviews, team, photos, articles, clips, questions, blocks].some((items) => items.length)) return null;

  return (
    <div className="cms-public-content">
      {blocks.length > 0 && <section className="cms-public-section"><div className="container"><p className="cms-kicker">SMILE DENTAL CLINIC</p><h2>More About Our Clinic</h2><div className="cms-public-grid">{blocks.map((item) => <article className="cms-public-card" key={item.id}>{value(item,"imageUrl") && <ContentImage src={value(item,"imageUrl")} alt={item.title}/>}<h3>{value(item,"section",item.title)}</h3><p>{value(item,"content")}</p></article>)}</div></div></section>}
      {team.length > 0 && <section className="cms-public-section cms-soft"><div className="container"><p className="cms-kicker">OUR EXPERT TEAM</p><h2>Meet Our Doctors</h2><div className="cms-public-grid">{team.map((item) => <article className="cms-public-card" key={item.id}><ContentImage src={value(item,"imageUrl")} alt={item.title}/><h3>{item.title}</h3><strong>{value(item,"specialization")}</strong><p>{[value(item,"qualification"),value(item,"experience")].filter(Boolean).join(" · ")}</p><p>{value(item,"bio")}</p></article>)}</div></div></section>}
      {reviews.length > 0 && <section className="cms-public-section"><div className="container"><p className="cms-kicker">PATIENT EXPERIENCES</p><h2>What Our Patients Say</h2><div className="cms-public-grid">{reviews.map((item) => <article className="cms-public-card" key={item.id}><div className="cms-stars">★★★★★</div><p>“{value(item,"quote") }”</p><h3>{value(item,"patient",item.title)}</h3><small>{value(item,"treatment")}</small></article>)}</div></div></section>}
      {photos.length > 0 && <section className="cms-public-section cms-soft"><div className="container"><p className="cms-kicker">OUR CLINIC</p><h2>Photo Gallery</h2><div className="cms-gallery-grid">{photos.map((item) => <article className="cms-gallery-card" key={item.id}><ContentImage src={value(item,"imageUrl")} alt={value(item,"alt",item.title)}/><h3>{value(item,"alt",item.title)}</h3></article>)}</div></div></section>}
      {articles.length > 0 && <section className="cms-public-section"><div className="container"><p className="cms-kicker">LATEST UPDATES</p><h2>Dental Care Articles</h2><div className="cms-public-grid">{articles.map((item) => <article className="cms-public-card" key={item.id}>{value(item,"imageUrl") && <ContentImage src={value(item,"imageUrl")} alt={item.title}/>}<small>{value(item,"category")}</small><h3>{item.title}</h3><p>{value(item,"excerpt",value(item,"content").slice(0,180))}</p></article>)}</div></div></section>}
      {clips.length > 0 && <section className="cms-public-section cms-soft"><div className="container"><p className="cms-kicker">WATCH & LEARN</p><h2>Clinic Videos</h2><div className="cms-public-grid">{clips.map((item) => <article className="cms-public-card" key={item.id}>{value(item,"thumbnailUrl") && <ContentImage src={value(item,"thumbnailUrl")} alt={item.title}/>}<h3>{item.title}</h3><p>{value(item,"description")}</p>{value(item,"videoUrl") && <Link href={value(item,"videoUrl")} target="_blank" rel="noreferrer">Watch video ↗</Link>}</article>)}</div></div></section>}
      {questions.length > 0 && <section className="cms-public-section"><div className="container"><p className="cms-kicker">NEED TO KNOW?</p><h2>Frequently Asked Questions</h2><div className="cms-faq-list">{questions.map((item) => <details key={item.id}><summary>{value(item,"question",item.title)}</summary><p>{value(item,"answer")}</p></details>)}</div></div></section>}
    </div>
  );
}
