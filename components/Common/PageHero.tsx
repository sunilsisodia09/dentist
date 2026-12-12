type Props = {
  title: string;
  subtitle: string;
};

export default function PageHero({ title, subtitle }: Props) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">YOUR SMILE, OUR PRIORITY</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}