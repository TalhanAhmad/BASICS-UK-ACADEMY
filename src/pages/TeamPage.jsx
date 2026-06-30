import { LinkedinLogo, SealCheck } from "@phosphor-icons/react";
import { MentorCard } from "../components/cards/MentorCard";
import { PageHero } from "../components/sections/PageHero";
import { mentors } from "../data/content";

export function TeamPage() {
  return <main>
    <PageHero eyebrow="Our team" title="Trusted guidance from doctors who know the journey" copy="Meet the practising NHS clinicians and medical educators behind BASICS UK Academy." />
    <section className="section"><div className="container">
      <div className="directors-grid">
        {mentors.slice(2).map((mentor, index) => <article className="director-profile" key={mentor.name}><img src={mentor.image} alt={mentor.name} /><div><span className="eyebrow">Director · BASICS UK Academy</span><h2>{mentor.name}</h2><p>{index === 0 ? "NHS clinician, medical educator and academy director supporting international doctors through UKMLA preparation, GMC registration and NHS career development." : "NHS doctor, mentor and academy director passionate about clinical communication, safe practice and helping international doctors thrive in UK medicine."}</p><span className="verified"><SealCheck weight="fill" /> Active company director</span><button><LinkedinLogo /> View professional profile</button></div></article>)}
      </div>
      <div className="section-heading"><span className="eyebrow">Faculty</span><h2>Meet your mentors</h2></div>
      <div className="mentor-grid mentor-grid--all">{mentors.map((mentor) => <MentorCard mentor={mentor} key={mentor.name} />)}</div>
    </div></section>
  </main>;
}
