import { ArrowUpRight } from "@phosphor-icons/react";

export function MentorCard({ mentor, large = false }) {
  return (
    <article className={`mentor-card ${large ? "mentor-card--large" : ""}`}>
      <img src={mentor.image} alt={`${mentor.name}, ${mentor.role}`} />
      <div><h3>{mentor.name}</h3><span>{mentor.role}</span><p>{mentor.specialty}</p><button>View profile <ArrowUpRight /></button></div>
    </article>
  );
}
