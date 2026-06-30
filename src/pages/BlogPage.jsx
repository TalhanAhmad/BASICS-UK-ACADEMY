import { useMemo, useState } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { ArticleCard } from "../components/cards/ArticleCard";
import { PageHero } from "../components/sections/PageHero";
import { articles } from "../data/content";

export function BlogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const visible = useMemo(() => articles.filter((item) => (category === "All" || item.category === category) && item.title.toLowerCase().includes(query.toLowerCase())), [query, category]);
  return <main>
    <PageHero eyebrow="Insights & guidance" title="Clear answers for your UK medical journey" copy="Evidence-led exam advice, GMC guidance and practical NHS career support from doctors who have been there." />
    <section className="section"><div className="container">
      <article className="featured-article"><img src="/assets/nhs-careers.png" alt="" /><div><span className="eyebrow">Featured · NHS careers</span><h2>The international doctor’s guide to starting work in the NHS</h2><p>From applications and interviews to your first week on the ward: a practical roadmap for a confident start.</p><button className="button button--primary">Read the guide</button></div></article>
      <div className="blog-toolbar"><div className="filter-bar">{["All", "PLAB 1", "PLAB 2", "GMC", "Career"].map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? "active" : ""}>{item}</button>)}</div><div className="search-field"><MagnifyingGlass /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles…" /></div></div>
      <div className="article-grid article-grid--page">{visible.map((article) => <ArticleCard key={article.title} article={article} />)}</div>
    </div></section>
  </main>;
}
