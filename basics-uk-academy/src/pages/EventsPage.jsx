import { useMemo, useState } from "react";
import { CalendarBlank, CheckCircle, Clock, MapPin } from "@phosphor-icons/react";
import { PageHero } from "../components/sections/PageHero";
import { events } from "../data/content";

export function EventsPage() {
  const [category, setCategory] = useState("All events");
  const [registered, setRegistered] = useState("");
  const enhanced = useMemo(() => events.map((event, index) => ({ ...event, category: ["Webinar", "Mock exam", "Crash course", "Live Q&A"][index] })), []);
  return <main>
    <PageHero eyebrow="Events" title="Learn live. Ask questions. Practise together." copy="Join focused webinars, mock exams, crash courses and mentorship sessions led by NHS doctors." />
    <section className="section"><div className="container">
      <div className="filter-bar">{["All events", "Webinar", "Mock exam", "Crash course", "Live Q&A"].map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className="events-list">{enhanced.filter((e) => category === "All events" || e.category === category).map((event) => <article key={event.title} className="event-card"><div className="event-date"><span>{event.month}</span><strong>{event.day}</strong></div><div className="event-card__body"><span className="eyebrow">{event.category} · {event.price}</span><h2>{event.title}</h2><div className="event-details"><span><Clock /> {event.time}</span><span><MapPin /> {event.type}</span><span><CalendarBlank /> 60 minutes</span></div></div><button className={`button ${registered === event.title ? "button--success" : "button--primary"}`} onClick={() => setRegistered(event.title)}>{registered === event.title ? <><CheckCircle /> Registered</> : "Register now"}</button></article>)}</div>
    </div></section>
  </main>;
}
