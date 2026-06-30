import { ArrowUpRight } from "@phosphor-icons/react";

export function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <img src={article.image} alt="" />
      <div><span className="eyebrow">{article.category}</span><h3>{article.title}</h3><p>15 June 2026 · {article.read}</p><button>Read article <ArrowUpRight /></button></div>
    </article>
  );
}
