import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Main } from "@/components/chrome/Main";
import { ChapterStage } from "@/components/hero/ChapterStage";
import { JsonLd } from "@/components/JsonLd";
import { NextTeaser } from "@/components/NextTeaser";
import { PageTheme } from "@/components/PageTheme";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { chapters, getChapter } from "@/content/chapters";
import { site, siteUrl } from "@/content/site";

type Props = { params: Promise<{ chapter: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return chapters.map((chapter) => ({ chapter: chapter.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return {};
  return {
    title: chapter.meta.title,
    description: chapter.meta.description,
    alternates: { canonical: `/${chapter.slug}` },
    // part of the legacy version: still reachable, but the home page is the one to find
    robots: { index: false },
  };
}

export default async function ChapterPage({ params }: Props) {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const next = getChapter(chapter.next)!;
  const dark = `${chapter.themePrefix}-dark` as const;
  const light = `${chapter.themePrefix}-light` as const;

  return (
    <Main>
      {chapter.slug === "about" && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            mainEntity: {
              "@type": "Person",
              name: site.name,
              description: site.description,
              url: siteUrl,
              sameAs: [site.github, site.linkedin],
            },
          }}
        />
      )}
      <PageTheme theme={dark} />
      <ChapterStage chapter={chapter} />
      {chapter.sections.map((section, i) => (
        <SectionRenderer key={i} section={section} theme={section.type === "cta" ? dark : light} />
      ))}
      <NextTeaser chapter={next} theme={`${next.themePrefix}-dark`} />
    </Main>
  );
}
