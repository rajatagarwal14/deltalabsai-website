"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { cities } from "../smilecrm/cities";

const MAIL = "mailto:neil@mail.deltalabsai.com";
const FORM = "/diagnostic";

function useFade() {
  const r = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.1 });
    if (r.current) o.observe(r.current);
    return () => o.disconnect();
  }, []);
  return [r, v];
}
function F({ children, d = 0, style = {} }) {
  const [r, v] = useFade();
  return <div ref={r} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(24px)", transition: `all 0.65s ease ${d}s`, ...style }}>{children}</div>;
}

const Ic = {
  Delta: ({ s = 28 }) => <svg width={s} height={s} viewBox="0 0 40 40" fill="none"><polygon points="20,5 35,33 5,33" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinejoin="round" /><circle cx="20" cy="22" r="3.5" fill="currentColor" opacity="0.3" /></svg>,
  Chk: () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>,
  Arr: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
};

function Btn({ children, href, v = "primary", ...p }) {
  const base = { display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 28px", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "all .2s", textDecoration: "none", border: "none" };
  const styles = v === "primary"
    ? { ...base, background: "#18181b", color: "#fff" }
    : { ...base, background: "transparent", color: "#18181b", border: "1.5px solid #e4e4e7" };
  return <a href={href} style={styles} {...p}>{children}</a>;
}

const features = [
  { title: "Booking on WhatsApp", desc: "A patient messages your clinic. The assistant offers open times from each doctor's working hours, skips leave, breaks and booked slots, and books the visit." },
  { title: "Tap-to-reply buttons", desc: "Patients tap instead of typing." },
  { title: "Reminders before each visit", desc: "Sent on WhatsApp." },
  { title: "English, Hindi and Hinglish", desc: "The assistant replies in the language your patients use." },
  { title: "WhatsApp consent checks", desc: "Messages your clinic starts, such as reminders and receipts, go only to patients who have messaged your clinic or ticked the WhatsApp box at the desk. A patient who asks to stop is not sent them again unless they write START." },
  { title: "No treatment fees in chat", desc: "The assistant does not quote treatment fees. If a patient asks about cost, it says the doctor will advise after a check-up." },
  { title: "Patient records", desc: "Registration form, medical history, dated WhatsApp consent, and uploads of X-rays and reports." },
  { title: "Doctor calendar", desc: "Working hours and leave for each doctor. Doctors get an email calendar invite for each visit and can accept or decline. If a doctor declines, SmileCRM looks for another doctor who is free, and flags the visit for the desk if there is none." },
  { title: "Billing at the desk", desc: "Bill a visit, record each payment and how it was made, and keep a running balance or advance. A receipt can be sent on WhatsApp to patients who have agreed to WhatsApp messages." },
  { title: "Feedback after a visit", desc: "Patients are asked how their visit went." },
  { title: "Where patients came from", desc: "Tagged WhatsApp links and a QR code for Google Maps, Instagram, Facebook, ads, your website and print. The dashboard counts chats started and new patients registered from each source." },
  { title: "A dashboard", desc: "Appointments, the day's queue, patients, reports and analytics." },
];

const notIncluded = [
  "No text messages. Messages go on WhatsApp.",
  "No automatic campaigns to bring back lapsed patients, and no promotional broadcasts to your patients.",
  "No integration with Practo or other clinic software.",
  "No Google Calendar sync. Doctors get email calendar invites instead.",
  "No import of your existing patient list as standard.",
  "No scanning or reading of paper forms.",
  "No multi-location dashboard, custom integrations or dedicated account manager.",
  "No phone calls by the assistant. It works in WhatsApp chat only.",
  "We do not run your ads, social media or website.",
  "Anything custom is quoted separately, in writing, before any work starts.",
];

const faqs = [
  { q: "Is SmileCRM difficult to set up?", a: "No. We do the setup with you, send written step by step instructions for anything your clinic has to approve, and check each step with you." },
  { q: "Does the assistant quote treatment fees to patients?", a: "No. If a patient asks about cost, the assistant says the doctor will advise after a check-up." },
  { q: "Can patients get a receipt?", a: "Yes. After a visit, the desk can send a receipt on WhatsApp for what was billed and paid, to patients who have agreed to WhatsApp messages." },
  { q: "Does it work with Practo?", a: "No. SmileCRM does not connect to Practo or other clinic software." },
  { q: "How is the price set?", a: "By written quote, after you tell us about your clinic. You agree it before anything starts." },
  { q: "Which languages does it use?", a: "English, Hindi and Hinglish." },
];

export default function DentalPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", color: "#18181b", background: "#fff" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #f4f4f5", padding: "14px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#18181b" }}>
            <Ic.Delta /><span style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.5 }}>Delta Labs AI</span>
          </a>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <a href="/blog" style={{ fontSize: 14, color: "#52525b", textDecoration: "none" }}>Blog</a>
            <a href="/diagnostic" style={{ fontSize: 14, color: "#52525b", textDecoration: "none" }}>Diagnostic</a>
            <Btn href={MAIL} v="primary" style={{ padding: "9px 20px", fontSize: 13 }}>Write to us</Btn>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px 60px", textAlign: "center" }}>
        <F>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 20, background: "#f0fdf4", color: "#16a34a", fontSize: 13, fontWeight: 600, marginBottom: 24 }}>Built for Independent Dental Clinics</div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5, margin: "0 0 20px" }}>
            A Dental AI Chatbot That Books <br />Appointments on WhatsApp
          </h1>
          <p style={{ fontSize: 18, color: "#52525b", maxWidth: 600, margin: "0 auto 32px", lineHeight: 1.6 }}>
            Patients message your clinic, the chatbot offers open times from each doctor's calendar and books the visit, and reminders go out before it. Built and run by Delta Labs AI for independent and small clinics.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn href={MAIL}>Send a short written enquiry <Ic.Arr /></Btn>
            <Btn href={FORM} v="secondary">Take Free Diagnostic</Btn>
          </div>
        </F>
      </section>

      {/* Problem */}
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "72px 24px" }}>
        <F>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>The problem every independent clinic faces</h2>
          <p style={{ fontSize: 16, color: "#52525b", lineHeight: 1.7 }}>
            You built your practice on trust and quality care. But behind the scenes, missed appointments drain your revenue and your front desk spends its day chasing confirmations.
          </p>
          <p style={{ fontSize: 16, color: "#52525b", lineHeight: 1.7, marginTop: 16 }}>
            Large dental chains have entire teams handling patient communication, follow-ups, and marketing. As an independent clinic, you do not need a team. You need the right system. That is exactly what SmileCRM was built for.
          </p>
        </F>
      </section>

      {/* Features */}
      <section style={{ background: "#fafafa", padding: "72px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <F><h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 40, textAlign: "center" }}>What it does today</h2></F>
          <F d={0.05}><p style={{ textAlign: "center", color: "#71717a", marginTop: -28, marginBottom: 40, fontSize: 15 }}>If something is not on this list, it is not part of SmileCRM.</p></F>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {features.map((f, i) => (
              <F key={i} d={i * 0.08}>
                <div style={{ background: "#fff", borderRadius: 12, padding: 28, border: "1px solid #f4f4f5", height: "100%" }}>
                  <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </F>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "72px 24px" }}>
        <F><h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, textAlign: "center" }}>Pricing</h2></F>
        <F d={0.1}><p style={{ textAlign: "center", color: "#52525b", maxWidth: 620, margin: "0 auto 24px", fontSize: 15, lineHeight: 1.7 }}>Pricing is by quote. Send us a short written enquiry about your clinic and we reply in writing with what is included and the price. Nothing starts until you have agreed the quote.</p></F>
        <F d={0.15}><div style={{ textAlign: "center", marginBottom: 48 }}><Btn href={MAIL}>Send a short written enquiry <Ic.Arr /></Btn></div></F>
        <F d={0.2}>
          <div style={{ maxWidth: 700, margin: "0 auto", borderRadius: 14, padding: 32, border: "1px solid #e4e4e7" }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>What is not included</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {notIncluded.map((f, j) => (
                <li key={j} style={{ fontSize: 14, color: "#52525b", marginBottom: 10, lineHeight: 1.6 }}>{f}</li>
              ))}
            </ul>
          </div>
        </F>
      </section>

      {/* FAQ */}
      <section style={{ background: "#fafafa", padding: "72px 24px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <F><h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32, textAlign: "center" }}>Frequently asked questions</h2></F>
          {faqs.map((f, i) => (
            <F key={i} d={i * 0.05}>
              <div style={{ borderBottom: "1px solid #e4e4e7", padding: "20px 0" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", background: "none", border: "none", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontSize: 16, fontWeight: 600, color: "#18181b", textAlign: "left" }}>
                  {f.q}
                  <span style={{ fontSize: 20, transition: "transform .2s", transform: openFaq === i ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                {openFaq === i && <p style={{ fontSize: 14, color: "#71717a", lineHeight: 1.7, marginTop: 12 }}>{f.a}</p>}
              </div>
            </F>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 700, margin: "0 auto", padding: "72px 24px", textAlign: "center" }}>
        <F>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Ready to transform your clinic?</h2>
          <p style={{ fontSize: 16, color: "#52525b", marginBottom: 32, lineHeight: 1.6 }}>
            Built for independent dental clinics that want fewer missed visits and a front desk that is not chasing confirmations.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn href={MAIL}>Send a short written enquiry <Ic.Arr /></Btn>
            <Btn href={FORM} v="secondary">Take Free Diagnostic</Btn>
          </div>
        </F>
      </section>

      {/* Cities We Serve */}
      <section style={{ background: "#fafafa", padding: "72px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <F><h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8, textAlign: "center" }}>SmileCRM for Dental Clinics Across India</h2></F>
          <F d={0.1}><p style={{ textAlign: "center", color: "#71717a", fontSize: 15, marginBottom: 48 }}>Find your city for setup details.</p></F>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
            {cities.filter((city) => city.tier === 1).map((city, i) => (
              <F key={city.slug} d={i * 0.02}>
                <li>
                  <Link href={`/smilecrm/${city.slug}`} style={{ display: "block", padding: "12px 16px", borderRadius: 10, border: "1px solid #e4e4e7", background: "#fff", color: "#18181b", textDecoration: "none", fontSize: 14, fontWeight: 500 }}>
                    SmileCRM {city.name}
                  </Link>
                </li>
              </F>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #f4f4f5", padding: "32px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 13, color: "#a1a1aa" }}>Delta Labs AI is operated by A.G. Ventures, India. All rights reserved.</p>
        <p style={{ fontSize: 12, color: "#a1a1aa", marginTop: 4 }}>neil@mail.deltalabsai.com</p>
      </footer>
    </div>
  );
}
