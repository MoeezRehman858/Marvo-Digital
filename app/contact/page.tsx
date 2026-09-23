import Reveal from '../../components/Reveal';
import ContactForm from './ContactForm';

export const metadata = {
  title: 'Contact — Mavro Digital',
  description: 'Get in touch with Mavro Digital to start your next web, content, design or growth project.',
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Get in touch</span>
            <h1>Tell us what you&apos;re trying to build.</h1>
            <p className="lead">Whether it&apos;s a full website, a content system, or a single campaign — send us the details and we&apos;ll get back to you with next steps.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0, borderBottom: 'none' }}>
        <div className="wrap grid grid-2" style={{ alignItems: 'start', gap: '56px' }}>
          <Reveal>
            <ContactForm />
          </Reveal>

          <div>
            <Reveal delay={60}>
              <div className="contact-info-item">
                <div>
                  <h4>Email</h4>
                  <p>hello@mavrodigital.com</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={130}>
              <div className="contact-info-item">
                <div>
                  <h4>Response time</h4>
                  <p>We reply to every inquiry within one business day.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="contact-info-item">
                <div>
                  <h4>Working hours</h4>
                  <p>Monday–Saturday, 9am–7pm</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={270}>
              <div className="contact-info-item">
                <div>
                  <h4>Best for</h4>
                  <p>New projects, ongoing retainers, and one-off campaigns.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}