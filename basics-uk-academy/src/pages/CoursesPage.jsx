import { useState } from "react";
import { CheckCircle, X } from "@phosphor-icons/react";
import { CourseCard } from "../components/cards/CourseCard";
import { PageHero } from "../components/sections/PageHero";
import { courses } from "../data/content";

export function CoursesPage() {
  const [filter, setFilter] = useState("All");
  const [booking, setBooking] = useState(null);
  const shown = filter === "All" ? courses : courses.filter((course) => course.category === filter);
  return (
    <main>
      <PageHero eyebrow="Courses" title="Focused preparation. Real clinical confidence." copy="Learn from practising NHS doctors through structured courses, realistic practice and personal feedback." />
      <section className="section"><div className="container">
        <div className="filter-bar">{["All", "PLAB / UKMLA", "Clinical skills", "UKMLA", "GMC & careers"].map((item) => <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
        <div className="listing-grid">{shown.map((course) => <div key={course.title}><CourseCard course={course} /><button className="button button--primary full-button" onClick={() => setBooking(course)}>Book this course</button></div>)}</div>
      </div></section>
      <section className="section section--tinted"><div className="container split-feature"><div><span className="eyebrow">Included with every course</span><h2>More than lessons: a complete learning system</h2><p>Every pathway combines expert teaching, guided practice, resources and feedback so you always know what to do next.</p></div><ul>{["Live expert-led teaching", "Session recordings", "Private student community", "Mock exams and feedback", "Progress tracking", "Mentor support"].map((item) => <li key={item}><CheckCircle weight="fill" /> {item}</li>)}</ul></div></section>
      {booking && <BookingModal course={booking} onClose={() => setBooking(null)} />}
    </main>
  );
}

function BookingModal({ course, onClose }) {
  const [sent, setSent] = useState(false);
  return <div className="modal-backdrop" onClick={onClose}><div className="form-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={onClose}><X /></button>{sent ? <div className="success-state"><CheckCircle weight="fill" /><h2>You’re on the list</h2><p>Our admissions team will contact you shortly about {course.title}.</p></div> : <><span className="eyebrow">Course booking</span><h2>{course.title}</h2><p>{course.duration} · {course.mode} · {course.price}</p><form onSubmit={(e) => {e.preventDefault(); setSent(true);}}><label>Full name<input required /></label><label>Email address<input required type="email" /></label><label>WhatsApp number<input required type="tel" /></label><button className="button button--primary">Request your place</button></form></>}</div></div>;
}
