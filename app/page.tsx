import Image from "next/image";
import { TextReveal } from "../components/text-reveal";

const navigation = ["Works", "Services", "Insights", "Pricing", "Company"];
const galleryImages = [
  "bits1.jpg", "bse1.jpg", "ch1.jpeg", "ci01.jpeg", "iitd1.jpg",
  "ism1.jpg", "nit01.jpg", "IISC01.jpg", "bits2.jpg", "bse2.jpg",
  "ch2.jpeg", "ci02.jpeg", "iitd2.jpg", "iitd3.jpg", "nit02.jpg",
  "IISC03.jpg", "bits3.jpg", "bse3.jpg",
];

function Mark() {
  return (
    <Image
      className="brand-logo"
      src="/logo.png"
      alt="Quant Insider"
      width={2720}
      height={864}
      priority
    />
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <nav className="nav-pill" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Quant Insider home">
            <Mark />
          </a>
          <div className="nav-links">
            {navigation.map((item) => (
              <a href={`#${item.toLowerCase()}`} key={item}>
                {item}
              </a>
            ))}
          </div>
        </nav>

        <div className="hero-copy" id="top">
          <h1 id="hero-title">
            <span>Master the markets.</span>
            <strong>Build with data.</strong>
          </h1>
          <p>
            Research smarter, test strategies, and uncover market signals
            <br className="desktop-break" /> with quantitative tools built for serious traders.
          </p>
          <a className="hero-cta" href="#insights">
            Explore Quant Insider <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="proof-section" id="works" aria-labelledby="proof-title">
        <div className="proof-intro">
          <div className="proof-eyebrow"><span /> Insights &amp; Learning</div>
          <div className="proof-heading-grid">
            <TextReveal id="proof-title" className="proof-title">
              Expert Insights, AI Tools, Smarter Investing.
            </TextReveal>
            <p>
              Discover expert analysis, AI-driven guidance, and practical resources designed to help you invest smarter and grow confidently.
            </p>
          </div>
        </div>

        <div className="proof-grid">
          <article className="capability-card capability-card--pink">
            <div className="card-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="7" /><path d="m10 9 4 3-4 3V9Z" /></svg></div>
            <h3>Video Tutorials</h3>
            <p>How-to videos on AI tools, features, and smarter investing.</p>
            <a href="#learn">Start Learning <span>→</span></a>
          </article>
          <article className="capability-card capability-card--lavender">
            <div className="card-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3 8 9-4 9 4-9 4-9-4Z" /><path d="M6 10v5c2.5 2 9.5 2 12 0v-5M12 12v6" /></svg></div>
            <h3>Academy</h3>
            <p>Learning center with tutorials, glossary, help docs, and expert tips.</p>
            <a href="#academy">Start Learning <span>→</span></a>
          </article>
          <article className="capability-card capability-card--blue">
            <div className="card-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5M10.5 8v5M8 10.5h5" /></svg></div>
            <h3>Market Lens</h3>
            <p>Actionable ideas and insights across stocks, ETFs, crypto, and forex.</p>
            <a href="#markets">Start Learning <span>→</span></a>
          </article>
          <article className="capability-card capability-card--peach">
            <div className="card-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" /></svg></div>
            <h3>Smart Investing</h3>
            <p>Explore AI-driven strategies and resources to invest more confidently.</p>
            <a href="#investing">Start Learning <span>→</span></a>
          </article>
        </div>
      </section>

      <section className="gallery-section" id="insights" aria-labelledby="gallery-title">
        <div className="gallery-heading" aria-label="Gallery">
          <h2 id="gallery-title" className="sr-only">Gallery</h2>
          <div className="gallery-marquee" aria-hidden="true">
            <div className="gallery-marquee__track">
              <span>Gallery</span><i>✳</i><span>Gallery</span><i>✳</i><span>Gallery</span><i>✳</i><span>Gallery</span><i>✳</i>
              <span>Gallery</span><i>✳</i><span>Gallery</span><i>✳</i><span>Gallery</span><i>✳</i><span>Gallery</span><i>✳</i>
            </div>
          </div>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <figure className={`gallery-tile gallery-tile--${(index % 8) + 1}`} key={image}>
              <Image src={`/events/${image}`} alt="Quant Insider event" fill sizes="(max-width: 760px) 50vw, 25vw" />
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
