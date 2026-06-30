import { useState } from "react";
import { CheckCircle, EnvelopeSimple, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { PageHero } from "../components/sections/PageHero";

export function ContactPage() {
  const [sent, setSent] = useState(false);
  return <main>
    <PageHero eyebrow="Contact" title="Let’s plan your next step" copy="Tell us where you are in your journey. Our team will help you choose the right course, event or mentorship pathway." />
    <section className="section"><div className="container contact-page-grid">
      <div className="contact-panel"><span className="eyebrow">Speak with us</span><h2>We’re here to help</h2><p>Get a clear, personal answer from a team that understands international doctors and UK medical training.</p><a href="https://wa.me/440000000000"><WhatsappLogo weight="fill" /><span><strong>WhatsApp</strong><small>Fastest response</small></span></a><a href="mailto:info@basicsukacademy.com"><EnvelopeSimple /><span><strong>Email</strong><small>info@basicsukacademy.com</small></span></a><a href="tel:+447700900219"><Phone /><span><strong>UK phone</strong><small>+44 7700 900 219</small></span></a><a href="#"><MapPin /><span><strong>Location</strong><small>London, United Kingdom</small></span></a></div>
      <div className="contact-form-wrap">{sent ? <div className="success-state"><CheckCircle weight="fill" /><h2>Message received</h2><p>Thank you. A member of the BASICS UK Academy team will reply within one working day.</p><button className="button button--secondary" onClick={() => setSent(false)}>Send another message</button></div> : <form className="contact-form" onSubmit={(e) => {e.preventDefault(); setSent(true);}}><div><label>Full name<input required /></label><label>Email address<input required type="email" /></label></div><div><label>WhatsApp number<input required type="tel" /></label><label>What can we help with?<select defaultValue="Course booking"><option>Course booking</option><option>Mentorship</option><option>Mock exam</option><option>Webinar</option><option>General question</option></select></label></div><label>Your message<textarea required rows="6" /></label><button className="button button--primary">Send inquiry</button></form>}</div>
    </div></section>
  </main>;
}
