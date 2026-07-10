import { contactLinks } from "../data/contact";
import { useReveal } from "../hooks/useReveal";

export function Contact() {
  const wrapRef = useReveal<HTMLDivElement>();

  return (
    <section id="contact">
      <div className="contact-wrap reveal" ref={wrapRef}>
        <span className="sec-num" style={{ display: "block", justifyContent: "center" }}>
          06 — Əlaqə
        </span>
        <h2 className="contact-title">
          Birlikdə bir şey <span className="accent">quraq?</span>
        </h2>
        <p className="contact-sub">
          Yeni layihələr, təcrübə imkanları və ya sadəcə kod barədə söhbət üçün mənə
          yazmaqdan çəkinmə.
        </p>
        <div className="contact-links">
          {contactLinks.map((link) => (
            <a
              className="clink"
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
