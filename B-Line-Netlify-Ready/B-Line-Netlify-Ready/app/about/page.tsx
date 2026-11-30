import Link from "next/link";
import { BreadcrumbsJsonLd } from "../seo-data";

export const metadata = {
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
  title: "About",
  description: "Learn about the B-Line Fishing Charters experience aboard Solstice from Huntington Harbour, and meet Captain Brady Smith.",
};

export default function AboutPage() {
  return (
    <main className="subpage">
      <nav className="subnav shell">
        <Link className="brand brand-logo" href="/"><img src="/bline-logo.png" alt="B-Line Charters" /></Link>
        <div>
          <Link href="/">Home</Link>
          <Link href="/spearfishing">Spearfishing</Link>
          <Link href="/boat-days">Boat Days</Link>
          <Link href="/conditions">Reports</Link>
          <Link href="/info">FAQ</Link>
          <Link href="/#book">Book a Trip</Link>
        </div>
      </nav>

      <header className="subhero about-hero shell">
        <p className="eyebrow">THE B-LINE EXPERIENCE</p>
        <h1>LOCAL WATER.<br/><em>REAL ADVENTURE.</em></h1>
        <p>B-Line Fishing Charters runs private fishing, spearfishing, Avalon shuttle, and island-day adventures from Huntington Harbour aboard Solstice, a 37-foot EdgeWater built to cover serious water comfortably.</p>
      </header>

      <section className="about-story shell">
        <div><p className="eyebrow dark">BUILT AROUND YOUR GROUP</p><h2>YOUR DAY.<br/>YOUR TARGETS.</h2></div>
        <div>
          <p>Every charter is private for your group of up to six. We plan around the season, weather, experience level, and what you want to chase&mdash;from a family&rsquo;s first island fishing trip to a long-range offshore mission.</p>
          <p>Beginners and families are welcome. Experienced anglers and freedivers can build a more specialized trip around Catalina, San Clemente Island, local coastal structure, or the offshore banks.</p>
        </div>
      </section>

      <section className="about-values">
        <div className="shell">
          <article><b>01</b><h3>PRIVATE</h3><p>Your group gets the entire boat and a trip shaped around your goals.</p></article>
          <article><b>02</b><h3>CAPABLE</h3><p>Solstice offers speed, range, open fishing space, a full tower, and triple outboards.</p></article>
          <article><b>03</b><h3>LOCAL</h3><p>Depart directly from Huntington Harbour for Southern California waters.</p></article>
        </div>
      </section>

      <section className="captain-profile shell">
        <div className="captain-photo"><img src="/images/solstice-underway.jpeg" alt="Solstice, B-Line Charters' 37-foot EdgeWater, underway in Huntington Harbour"/></div>
        <div className="captain-copy"><p className="eyebrow dark">CAPTAIN OF SOLSTICE</p><h2>LED FROM<br/><em>SOLSTICE.</em></h2><h3>CAPTAIN BRADY SMITH</h3><p>Captain Brady Smith leads B-Line trips aboard <em>Solstice</em>, a 37-foot EdgeWater operating from Huntington Harbour. B-Line’s summer 2027 fishing program is built around private local kelp and reef trips, Catalina and San Clemente Island runs, offshore-bank trips, and planned spearfishing support.</p><p>Brady works with each group to shape the day around conditions, experience level, and the trip’s targets. He keeps the plan practical, the communication clear, and the binoculars close when the birds start working.</p></div>
      </section>

      <section className="reviews-section shell">
        <div>
          <p className="eyebrow dark">GUEST LOGBOOK</p>
          <h2>REAL TRIPS.<br/>REAL REVIEWS.</h2>
        </div>
        <div className="reviews-empty">
          <span aria-hidden="true">★ ★ ★ ★ ★</span>
          <h3>THE FIRST STORIES ARE COMING.</h3>
          <p>We only publish feedback from people who have actually been aboard Solstice. As B-Line trips roll out, genuine guest reviews and catch photos will be added here.</p>
          <a href="mailto:blinecharters.com@gmail.com?subject=B-Line%20guest%20review">Share your trip &rarr;</a>
        </div>
      </section>

      <section className="subpage-cta">
        <div className="shell">
          <p className="eyebrow">COME FISH WITH US</p>
          <h2>MAKE IT A DAY TO REMEMBER.</h2>
          <Link className="button light" href="/#book">Request a Trip <span>→</span></Link>
        </div>
      </section>

      <BreadcrumbsJsonLd items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
    </main>
  );
}
