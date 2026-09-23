import Link from 'next/link';
import Reveal from '../../components/Reveal';

export const metadata = {
  title: 'Services — Mavro Digital',
  description:
    'Web development, SEO, social media, content creation, video editing, design, animation, paid ads and AI agents — all under one team.',
};

const SERVICES = [
  { n: '01', title: 'Web Development', desc: 'Custom websites and web applications built for performance, clarity and conversion — from marketing sites to full product builds.', tags: 'Responsive builds · CMS integration · Speed optimization' },
  { n: '02', title: 'SEO & GMB Optimization', desc: 'Technical and on-page SEO paired with Google Business Profile optimization to win both search results and local map visibility.', tags: 'Keyword strategy · On-page fixes · Local ranking' },
  { n: '03', title: 'Social Media Management', desc: 'End-to-end handling of your social presence — content calendars, posting, captions and community engagement.', tags: 'Content calendars · Scheduling · Community replies' },
  { n: '04', title: 'Content Creation', desc: 'Videos, reels, static posts and carousel posts produced to match each platform\u2019s format and audience behavior.', tags: 'Reels · Static posts · Carousels' },
  { n: '05', title: 'Video Editing', desc: 'Clean, fast-paced edits for ads, social content, YouTube and brand films — cut for retention, not just polish.', tags: 'Short-form cuts · Long-form edits · Color & sound' },
  { n: '06', title: 'Graphic Designing', desc: 'Brand identity, social creatives, packaging and print or digital collateral, all built on a consistent visual system.', tags: 'Brand assets · Social graphics · Print design' },
  { n: '07', title: 'Animated Explainer Videos', desc: 'Motion-based explainer videos that break down a product, service or process into something viewers actually retain.', tags: 'Script & storyboard · Motion design · Voiceover sync' },
  { n: '08', title: 'Animated Posts', desc: 'Motion graphics for feeds, stories and reels — built to stand out in a scroll without needing a full video shoot.', tags: 'Looping motion · Kinetic type · Story formats' },
  { n: '09', title: 'Meta & Google Ads', desc: 'Paid campaigns across Meta and Google — planned around real targets, tracked properly and optimized on a schedule, not left running blind.', tags: 'Campaign setup · Audience targeting · Reporting' },
  { n: '10', title: 'AI Agents', desc: 'Custom AI agents for customer support, lead qualification and internal workflows, built around how your business actually operates.', tags: 'Support agents · Lead capture · Workflow automation' },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">What we do</span>
            <h1>Ten services. One team that keeps them all pointed the same way.</h1>
            <p className="lead">Pick one service or build a full stack — everything below is designed to plug into the same strategy so your brand looks and sounds consistent everywhere it shows up.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="grid grid-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={(i % 2) * 80}>
                <div className="card">
                  <div className="card-icon">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="card-link">{s.tags}</span>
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
                <span className="eyebrow">Not sure where to start?</span>
                <h2 className="mt-16">Tell us the goal — we&apos;ll tell you which services get you there.</h2>
              </div>
              <Link href="/contact" className="btn btn-primary">Book a call</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}