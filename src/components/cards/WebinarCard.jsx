import { Play } from "@phosphor-icons/react";

export function WebinarCard({ webinar, onPlay }) {
  return (
    <article className="webinar-card" onClick={() => onPlay?.(webinar)}>
      <div className="webinar-card__image"><img src={webinar.image} alt="" /><button aria-label={`Play ${webinar.title}`}><Play weight="fill" /></button><span>{webinar.duration}</span></div>
      <h3>{webinar.title}</h3><p>{webinar.mentor}</p>
    </article>
  );
}
