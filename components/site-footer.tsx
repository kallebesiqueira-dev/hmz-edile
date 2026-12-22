import Image from "next/image";
import { BUSINESS } from "@/lib/contact";
import { NAV_ITEMS } from "@/lib/content";

type SiteFooterProps = {
  onContact: () => void;
};

export function SiteFooter({ onContact }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-top" data-reveal>
        <a className="footer-logo" href="#top" aria-label="HMZ Edilizia Finiture">
          <Image
            src="/brand/hmz-logo-edilizia-finiture-white.png"
            alt="HMZ Edilizia · Finiture"
            width={280}
            height={234}
          />
        </a>
        <span className="footer-rule" aria-hidden="true" />
        <button className="footer-talk-btn" type="button" onClick={onContact}>
          <span className="footer-talk display">Parliamone.</span>
        </button>
      </div>
      <div className="footer-line" />
      <div className="footer-bottom" data-reveal data-reveal-delay="0.08">
        <nav className="footer-nav" aria-label="Footer">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              <span>{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <span className="footer-split" aria-hidden="true" />
        <div className="footer-contact">
          <div className="footer-contact-label">
            <PhoneIcon />
            Telefono
          </div>
          <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
        </div>
        <span className="footer-split" aria-hidden="true" />
        <div className="footer-contact">
          <div className="footer-contact-label">
            <MailIcon />
            Email
          </div>
          <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
        </div>
        <span className="footer-split" aria-hidden="true" />
        <div className="footer-contact">
          <div className="footer-contact-label">
            <PinIcon />
            Zona operativa
          </div>
          <p>{BUSINESS.area}</p>
        </div>
      </div>
      <p className="footer-copy">© 2026 {BUSINESS.legalName}</p>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg className="footer-icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M8.2 4.8h3.1l1.4 3.6-1.9 1.2a12.4 12.4 0 0 0 6.6 6.6l1.2-1.9 3.6 1.4v3.1c0 .8-.6 1.5-1.4 1.6-7.3.8-13.4-5.3-12.6-12.6.1-.8.8-1.4 1.6-1.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="footer-icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="4.5" y="7.5" width="19" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="m5.2 8.4 8.8 6.4 8.8-6.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className="footer-icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 24s7-6.1 7-11.1A7 7 0 0 0 7 12.9C7 17.9 14 24 14 24Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="14" cy="12.6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
