import Link from 'next/link';
import Image from 'next/image';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';

const SERVICES = [
  { n: '01', title: 'Web Development', desc: 'Custom websites and web apps built for speed, clarity and conversion.' },
  { n: '02', title: 'SEO & GMB Optimization', desc: 'Rank higher on Google search and Maps with technical and local SEO.' },
  { n: '03', title: 'Social Media Management', desc: 'Planning, posting and community growth across your key platforms.' },
  { n: '04', title: 'Content Creation', desc: 'Videos, reels, static posts and carousels made to actually get watched.' },
  { n: '05', title: 'Video Editing', desc: 'Sharp, on-brand edits for ads, socials, YouTube and brand films.' },
  { n: '06', title: 'Graphic Designing', desc: 'Visual identity, social creatives, and print or digital collateral.' },
  { n: '07', title: 'Animated Explainers', desc: 'Motion videos that turn a complex product or idea into something simple.' },
  { n: '08', title: 'Animated Posts', desc: 'Motion graphics built for feeds, stories and reels that stop the scroll.' },
  { n: '09', title: 'Meta & Google Ads', desc: 'Paid campaigns that are planned, tracked and optimized for real return.' },
  { n: '10', title: 'AI Agents', desc: 'Custom AI agents for support, lead capture and internal automation.' },
];

const STEPS = [
  { n: '1', title: 'Discovery & strategy', desc: 'We map your goals, audience and current digital footprint before touching a single design file.' },
  { n: '2', title: 'Build & create', desc: 'Our team designs, develops and produces — website, content or campaign — against a shared timeline.' },
  { n: '3', title: 'Launch', desc: 'We ship, test and hand over with clear documentation, not a black box.' },
  { n: '4', title: 'Grow & optimize', desc: 'Ongoing reporting and iteration, so results compound instead of plateauing.' },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow">Strategy · Content · Growth</span>

            <h1>We build digital work that <span className="accent">moves the number</span> that matters.</h1>
            <div className="hero-cta">
              <Link href="/contact" className="btn btn-primary">Start a project</Link>
              <Link href="/services" className="btn btn-outline">See our work</Link>
            </div>
            <div className="hero-stats">
              <div><strong><CountUp target={250} suffix="+" /></strong><span>Projects completed</span></div>
              <div><strong>1</strong><span>Point of contact, start to finish</span></div>
              <div><strong>24/7</strong><span>AI-assisted support layer</span></div>
            </div>
          </div>
          <div className="hero-art">
            <Image src="/logo-icon.png" alt="Mavro Digital arrow mark" width={420} height={323} priority />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">What we do</span>
              <h2 className="mt-16">Ten disciplines, one accountable team</h2>
              <p>Every service below plugs into the same strategy — so your site, your search rankings, your content and your ads all pull in the same direction instead of living in separate silos.</p>
            </div>
          </Reveal>
          <div className="grid grid-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 60}>
                <div className="card">
                  <div className="card-icon">{s.n}</div>
                  <h3>{s.title}</h3>

                  <p>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-32 text-center">
            <Link href="/services" className="btn btn-outline">View all services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">How we work</span>
              <h2 className="mt-16">A straightforward process, start to finish</h2>
            </div>
          </Reveal>
          <div className="grid grid-2">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <div className="step">
                  <span className="step-index">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p className="mt-8" style={{ color: 'var(--muted-gray)' }}>{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      <section className="section section-alt" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <Reveal>
            <div className="cta-band">
              <div>
                <span className="eyebrow">Bigger ideas. Smarter strategy.</span>
                <h2 className="mt-16">Ready to build something that actually grows?</h2>
              </div>
              <Link href="/contact" className="btn btn-primary">Get started</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}