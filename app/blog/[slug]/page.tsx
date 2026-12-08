import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "../../content";
import { Photo, Section } from "../../site";

function lookup(slug: string) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return article;
}

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const article = lookup((await params).slug);
  return { title: article.title, description: article.summary };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = lookup((await params).slug);
  return <main><Section className="intro"><Link className="arrow back" href="/blog">← The journal</Link><div className="eyebrow">{article.category}</div><h1>{article.title}</h1><p className="lead">{article.summary}</p>{article === articles[0] && <p className="meta">[DATE] · 6 min read</p>}{article.banner && <Photo name={article.banner} className="article-hero" sizes="(max-width: 955px) 89vw, 850px" quality={90} />}</Section></main>;
}
