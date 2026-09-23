import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <Image src="/logo-icon.png" alt="Mavro Digital logo" width={34} height={26} style={{ height: '34px', width: 'auto' }} />
              <span>MAVRO <b>DIGITAL</b></span>
            </Link>
            <p>A full-service digital agency covering strategy, content and growth for brands that want one accountable team.</p>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <Link href="/services">Web Development</Link>
            <Link href="/services">SEO &amp; Ads</Link>
            <Link href="/services">Content &amp; Design</Link>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>

            <p>hello@mavrodigital.com</p>
            <p>Mon–Sat, 9am–7pm</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Mavro Digital. All rights reserved.</span>
          <span>Strategy · Content · Growth</span>
        </div>
      </div>
    </footer>
  );
}