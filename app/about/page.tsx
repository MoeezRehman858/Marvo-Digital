import Link from 'next/link';
import Reveal from '../../components/Reveal';

export const metadata = {
  title: 'About — Mavro Digital',
  description: 'Mavro Digital is a modern digital agency built on strategy, content and growth.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">About Mavro Digital</span>
            <h1>Bigger ideas. Smarter strategy. Real growth.</h1>
            <p className="lead">
              Mavro Digital is a modern digital agency focused on strategy, content and growth. We combine
              creativity, technology and performance to help businesses turn ideas into digital experiences
              that actually move numbers.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid grid-2" style={{ alignItems: 'start' }}>
          <Reveal>
            <div>
              <span className="eyebrow">Our story</span>
              <h2 className="mt-16">Why Mavro exists</h2>
              <p className="mt-24" style={{ color: 'var(--muted-gray)' }}>

                Most businesses end up juggling a web developer, a designer, a social media freelancer and
                an ads specialist — none of whom talk to each other. Mavro Digital was built to close that
                gap: one team, one strategy, and every discipline pulling toward the same growth goal.
              </p>
              <p className="mt-16" style={{ color: 'var(--muted-gray)' }}>
                The name reflects the mission — combining momentum with direction. Our logo&apos;s upward
                arrow is a literal read on what we&apos;re here to deliver: measurable, visible growth.
              </p>
            </div>
          </Reveal>
          <div>
            <span className="eyebrow">How we think</span>
            <h2 className="mt-16">Our approach</h2>
            <div className="mt-24" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <Reveal delay={100}>
                <div className="step">
                  <span className="step-index">1</span>
                  <div>
                    <h3>Strategy before execution</h3>
                    <p className="mt-8" style={{ color: 'var(--muted-gray)' }}>Every project starts with the business goal, not the deliverable.</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={180}>
                <div className="step">
                  <span className="step-index">2</span>
                  <div>
                    <h3>One team, full accountability</h3>
                    <p className="mt-8" style={{ color: 'var(--muted-gray)' }}>No handoffs between vendors — the same team owns strategy through delivery.</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <div className="step">
                  <span className="step-index">3</span>
                  <div>
                    <h3>Built to be measured</h3>
                    <p className="mt-8" style={{ color: 'var(--muted-gray)' }}>If we can&apos;t track it, we don&apos;t ship it. Every deliverable ties back to a number.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <span className="eyebrow">What we value</span>
              <h2 className="mt-16">The principles behind the work</h2>
            </div>
          </Reveal>
          <div className="grid grid-3">
            <Reveal delay={0}>
              <div className="card">
                <h3>Clarity</h3>
                <p>We say what we&apos;re doing and why — no jargon standing in for a plan.</p>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className="card">
                <h3>Craft</h3>

                <p>Design, code and content are all held to the same bar: does it hold up on close inspection?</p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="card">
                <h3>Compounding growth</h3>
                <p>We build systems — content engines, SEO foundations, ad structures — that keep paying off, not one-off wins.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="wrap">
          <Reveal>
            <div className="cta-band">
              <div>
                <span className="eyebrow">Work with us</span>
                <h2 className="mt-16">Let&apos;s find out what Mavro can build for you.</h2>
              </div>
              <Link href="/contact" className="btn btn-primary">Get in touch</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}