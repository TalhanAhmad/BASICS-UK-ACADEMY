import { EnvelopeSimple, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Brand } from "../ui/Brand";

export function Footer() {
  return (
    <>
      <section className="contact-strip">
        <div className="container contact-strip__inner">
          <Brand />
          <p>Speak with our team and get a personalised study plan.</p>
          <Link className="button button--primary" to="/contact">Book now</Link>
          <span>OR</span>
          <a className="whatsapp-cta" href="https://wa.me/440000000000"><WhatsappLogo weight="fill" /> Chat on WhatsApp</a>
        </div>
      </section>
      <footer className="footer">
        <div className="container footer-grid">
          <div><Brand inverse /><p>Empowering international doctors to achieve their NHS goals through expert-led education and support.</p></div>
          <div><h4>Quick links</h4><Link to="/">Home</Link><Link to="/courses">Courses</Link><Link to="/events">Events</Link><Link to="/team">Our team</Link></div>
          <div><h4>Resources</h4><Link to="/webinars">Webinars</Link><Link to="/blog">Study guides</Link><Link to="/blog">Exam tips</Link><Link to="/contact">FAQs</Link></div>
          <div><h4>Contact us</h4><p><EnvelopeSimple /> info@basicsukacademy.com</p><p><Phone /> +44 7700 900 219</p><p><MapPin /> London, United Kingdom</p></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 BASICS UK Academy</span><span>Privacy · Terms · Cookies</span></div>
      </footer>
    </>
  );
}
