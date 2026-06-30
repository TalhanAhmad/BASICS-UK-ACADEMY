import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, CalendarBlank, ChartLineUp, CheckCircle, ClipboardText, FirstAid,
  GraduationCap, Heartbeat, Play, ShieldCheck, Star, UsersThree, WhatsappLogo, X,
} from "@phosphor-icons/react";
import { articles, courses, events, mentors, webinars } from "../data/content";
import { Button } from "../components/ui/Button";
import { SectionTitle } from "../components/ui/SectionTitle";
import { CourseCard } from "../components/cards/CourseCard";
import { MentorCard } from "../components/cards/MentorCard";
import { WebinarCard } from "../components/cards/WebinarCard";
import { ArticleCard } from "../components/cards/ArticleCard";
import { FaqSection } from "../components/sections/FaqSection";

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: 0.55 } };

export function HomePage() {
  const [courseTab, setCourseTab] = useState("PLAB / UKMLA");
  const [selectedWebinar, setSelectedWebinar] = useState(null);

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .65 }}>
            <span className="eyebrow">PLAB / UKMLA · GMC · NHS Careers</span>
            <h1>PLAB / UKMLA Preparation Guided by NHS Doctors</h1>
            <p>Expert-led preparation, GMC-focused guidance and career support for international doctors—every step of the way to NHS success.</p>
            <div className="hero-actions"><Button to="/courses">View courses</Button><Button to="/contact" variant="secondary" icon={false}>Book free consultation</Button></div>
            <a className="whatsapp-link" href="https://wa.me/440000000000"><WhatsappLogo weight="fill" /> Chat on WhatsApp</a>
            <div className="rating"><strong>Excellent</strong><span>{[1,2,3,4,5].map((n) => <Star key={n} weight="fill" />)}</span><small>4.8 from 1,200+ doctors</small></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }}>
            <img src="/assets/hero-doctors.png" alt="International doctors learning together in a clinical teaching session" />
            <div className="live-session"><span className="live-session__icon"><CalendarBlank /></span><div><small>NEXT LIVE SESSION</small><strong>PLAB 2 Clinical Case Workshop</strong><span>24 July 2026 · 10:00 AM BST · Online</span></div><Button to="/events" icon={false}>Register now</Button></div>
          </motion.div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          {[
            [ShieldCheck, "UK Registered Company", "Registered in England & Wales."],
            [UsersThree, "NHS Doctor-Led", "Experienced NHS mentors."],
            [Heartbeat, "GMC-Focused Support", "Guidance aligned to UK standards."],
            [ChartLineUp, "Proven Outcomes", "Thousands supported worldwide."],
          ].map(([Icon, title, copy]) => <div key={title}><Icon /><span><strong>{title}</strong><small>{copy}</small></span></div>)}
        </div>
      </section>

      <motion.section className="section journey" {...reveal}>
        <div className="container">
          <SectionTitle eyebrow="Your journey" title="A clear route to your NHS career" copy="Focused guidance at every milestone, from your first study plan to your first NHS post." />
          <div className="journey-grid">
            {[
              [GraduationCap, "Prepare", "Build knowledge with expert-led PLAB and UKMLA courses."],
              [FirstAid, "Practise", "Sharpen exam technique with realistic stations and feedback."],
              [ClipboardText, "Register", "Navigate GMC registration clearly and confidently."],
              [ChartLineUp, "Progress", "Secure NHS roles and grow your medical career in the UK."],
            ].map(([Icon, title, copy], index) => <article key={title}><span>{index + 1}</span><Icon /><h3>{title}</h3><p>{copy}</p>{index < 3 && <ArrowRight className="journey-arrow" />}</article>)}
          </div>
        </div>
      </motion.section>

      <motion.section className="section section--tinted" {...reveal}>
        <div className="container">
          <SectionTitle eyebrow="Courses" title="Featured learning pathways" action={<Button to="/courses" variant="link">View all courses</Button>} />
          <div className="tab-row">{["PLAB / UKMLA", "Clinical skills", "GMC & careers", "Professional development"].map((tab) => <button className={courseTab === tab ? "active" : ""} onClick={() => setCourseTab(tab)} key={tab}>{tab}</button>)}</div>
          <div className="course-grid"><CourseCard course={courses[0]} featured />{courses.slice(1).map((course) => <CourseCard course={course} key={course.title} />)}</div>
        </div>
      </motion.section>

      <section className="stats-band">
        <div className="container">{[["10,000+", "Doctors trained"], ["85%+", "PLAB 1 pass rate"], ["75%+", "PLAB 2 pass rate"], ["2,000+", "NHS placements"], ["120+", "Countries represented"]].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      </section>

      <motion.section className="section" {...reveal}>
        <div className="container">
          <SectionTitle eyebrow="Live learning" title="Upcoming events" action={<Button to="/events" variant="link">View all events</Button>} />
          <div className="events-row">{events.map((event) => <article className="event-compact" key={event.title}><div><span>{event.month}</span><strong>{event.day}</strong></div><h3>{event.title}</h3><p>{event.time} · {event.type}</p><Button to="/events" variant="secondary">Register</Button></article>)}</div>
        </div>
      </motion.section>

      <motion.section className="section section--tinted" {...reveal}>
        <div className="container">
          <SectionTitle eyebrow="Our faculty" title="Meet doctors who practise and teach in the NHS" action={<Button to="/team" variant="link">Meet the team</Button>} />
          <div className="mentor-grid">{mentors.map((mentor, i) => <MentorCard key={mentor.name} mentor={mentor} large={i === 0} />)}</div>
        </div>
      </motion.section>

      <motion.section className="section" {...reveal}>
        <div className="container">
          <SectionTitle eyebrow="Learn for free" title="Webinar library" action={<Button to="/webinars" variant="link">View all webinars</Button>} />
          <div className="webinar-grid">{webinars.map((webinar) => <WebinarCard key={webinar.title} webinar={webinar} onPlay={setSelectedWebinar} />)}</div>
        </div>
      </motion.section>

      <motion.section className="section section--tinted" {...reveal}>
        <div className="container">
          <SectionTitle eyebrow="Latest guidance" title="Career and exam insights" action={<Button to="/blog" variant="link">View all articles</Button>} />
          <div className="article-grid">{articles.map((article) => <ArticleCard key={article.title} article={article} />)}</div>
        </div>
      </motion.section>

      <section className="testimonial">
        <div className="container testimonial__inner">
          <img src="/assets/mentor-priya.png" alt="" />
          <div><span className="quote-mark">“</span><p>BASICS UK Academy played a huge role in my success. The teaching is excellent, the mentors are supportive, and the resources are spot on. I passed PLAB 2 on my first attempt and secured my NHS job within three months.</p><strong>Dr. Ananya Sharma</strong><small>PLAB 1 & 2 passer · Now working in the NHS</small></div>
        </div>
      </section>

      <FaqSection />

      {selectedWebinar && <div className="modal-backdrop" onClick={() => setSelectedWebinar(null)}><div className="video-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedWebinar(null)}><X /></button><img src={selectedWebinar.image} alt="" /><span><Play weight="fill" /></span><h2>{selectedWebinar.title}</h2><p>Prototype preview — connect this card to the academy video library in the production phase.</p></div></div>}
    </main>
  );
}
