import type { Metadata } from "next";
import { ChapterCard } from "@/components/ChapterCard";
import { Main } from "@/components/chrome/Main";
import { HomeHero } from "@/components/hero/HomeHero";
import { PageTheme } from "@/components/PageTheme";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { SiteFooter } from "@/components/SiteFooter";
import { chapters } from "@/content/chapters";
import { site } from "@/content/site";
import { Reveal } from "@/motion/Reveal";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Previous version", robots: { index: false } };

/** The home page from before the one-page version. It leads to the chapter pages. */
export default function LegacyHome() {
  return (
    <>
      <Main>
        <PageTheme theme="home-dark" />
        <HomeHero name={site.name} lead={site.home.lead} pill={site.home.pill} />
        {site.home.sections.map((section, i) => (
          <SectionRenderer key={i} section={section} theme="home-light" />
        ))}
        <section className={styles.chapters} id="chapters" data-theme="grey">
          <div className={styles.head}>
            <div className="hairline" />
            <Reveal as="h2" className="serif">
              {site.home.chaptersTitle}
            </Reveal>
          </div>
          <div className={styles.cards}>
            {chapters.map((chapter) => (
              <ChapterCard key={chapter.slug} chapter={chapter} variant="home" />
            ))}
          </div>
        </section>
      </Main>
      <SiteFooter title={site.cta} />
    </>
  );
}
