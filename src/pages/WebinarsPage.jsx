import { useMemo, useState } from "react";
import { MagnifyingGlass, Play, X } from "@phosphor-icons/react";
import { WebinarCard } from "../components/cards/WebinarCard";
import { PageHero } from "../components/sections/PageHero";
import { webinars } from "../data/content";

export function WebinarsPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const visible = useMemo(() => webinars.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())), [query]);
  return <main>
    <PageHero eyebrow="Free webinar library" title="Practical guidance, whenever you need it" copy="Watch expert sessions on PLAB, UKMLA, GMC registration and building your NHS career." />
    <section className="section"><div className="container">
      <div className="search-field"><MagnifyingGlass /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search webinars by topic or exam…" /></div>
      <div className="featured-video"><img src="/assets/webinar-studio.png" alt="" /><button onClick={() => setSelected(webinars[0])}><Play weight="fill" /></button><div><span className="eyebrow">Featured webinar</span><h2>PLAB 2 Communication Skills Explained</h2><p>A practical framework for clear, empathetic and safe NHS-style consultations.</p></div></div>
      <div className="webinar-grid webinar-grid--library">{visible.map((webinar) => <WebinarCard key={webinar.title} webinar={webinar} onPlay={setSelected} />)}</div>
    </div></section>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="video-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X /></button><img src={selected.image} alt="" /><span><Play weight="fill" /></span><h2>{selected.title}</h2><p>Video playback is represented as a prototype interaction.</p></div></div>}
  </main>;
}
