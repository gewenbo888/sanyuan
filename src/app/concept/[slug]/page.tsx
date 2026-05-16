import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { CONCEPTS, getConcept } from "@/lib/data/concepts";
import ConceptView from "./ConceptView";

export function generateStaticParams() {
  return CONCEPTS.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getConcept(params.slug);
  if (!c) return { title: "Not found" };
  const title = `${c.subject.en} · ${c.subject.zh} — Sanyuan`;
  const description = `${c.tagline.en} | ${c.tagline.zh}`;
  return {
    title,
    description,
    alternates: {
      canonical: `/concept/${c.slug}`,
      languages: { en: `/concept/${c.slug}`, "zh-CN": `/concept/${c.slug}`, "x-default": `/concept/${c.slug}` },
    },
    openGraph: {
      title,
      description,
      url: `https://sanyuan.psyverse.fun/concept/${c.slug}`,
      siteName: "Sanyuan · 三元",
      type: "article",
      locale: "en_US",
      alternateLocale: ["zh_CN"],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function ConceptPage({ params }: { params: { slug: string } }) {
  const c = getConcept(params.slug);
  if (!c) notFound();
  return <ConceptView concept={c} />;
}
