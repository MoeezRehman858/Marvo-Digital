'use client';

import { useState, FormEvent } from 'react';

const SERVICE_OPTIONS = [
  'Web Development',
  'SEO & GMB Optimization',
  'Social Media Management',
  'Content Creation',
  'Video Editing',
  'Graphic Designing',
  'Animated Explainer Videos',
  'Animated Posts',
  'Meta & Google Ads',
  'AI Agents',
  'Not sure yet',
];

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');

    // TODO: replace this with a real submit — e.g. POST to an API route,
    // or a form service like Formspree: fetch('https://formspree.io/f/yourID', {...})
    setTimeout(() => setStatus('sent'), 600);
  }

  if (status === 'sent') {
    return (

      <div className="card">
        <h3>Thanks — message sent.</h3>
        <p>We&apos;ll get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-2" style={{ gap: '20px' }}>
        <div className="form-field">
          <label htmlFor="name">Full name</label>
          <input type="text" id="name" name="name" placeholder="Your name" required />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@company.com" required />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="service">Service you&apos;re interested in</label>
        <select id="service" name="service" defaultValue={SERVICE_OPTIONS[0]}>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="message">Project details</label>
        <textarea id="message" name="message" placeholder="Tell us a bit about your goals, timeline and budget range." required />

      </div>

      <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}