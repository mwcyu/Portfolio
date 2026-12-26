import type { Section, ThemeKey } from "@/content/types";
import { ArchTable } from "./ArchTable";
import { BigQuote } from "./BigQuote";
import { Bleed } from "./Bleed";
import { ChapterHead } from "./ChapterHead";
import { Cta } from "./Cta";
import { FactsRow } from "./FactsRow";
import { Flow } from "./Flow";
import { Lead } from "./Lead";
import { ListBlock } from "./ListBlock";
import { Row } from "./Row";
import { Statement } from "./Statement";

type Props = { section: Section; theme: ThemeKey };

export function SectionRenderer({ section, theme }: Props) {
  switch (section.type) {
    case "statement":
      return <Statement title={section.title} text={section.text} theme={theme} />;
    case "chapterHead":
      return <ChapterHead title={section.title} text={section.text} theme={theme} />;
    case "facts":
      return <FactsRow items={section.items} theme={theme} />;
    case "row":
      return (
        <Row
          id={section.id}
          art={section.art}
          title={section.title}
          body={section.body}
          made={section.made}
          fact={section.fact}
          whose={section.whose}
          link={section.link}
          alt={section.alt}
          small={section.small}
          theme={theme}
        />
      );
    case "list":
      return <ListBlock title={section.title} heading={section.heading} items={section.items} theme={theme} />;
    case "flow":
      return <Flow title={section.title} steps={section.steps} failure={section.failure} theme={theme} />;
    case "arch":
      return <ArchTable title={section.title} intro={section.intro} rows={section.rows} theme={theme} />;
    case "quote":
      return <BigQuote text={section.text} caption={section.caption} theme={theme} />;
    case "lead":
      return <Lead text={section.text} theme={theme} />;
    case "bleed":
      return <Bleed art={section.art} theme={theme} />;
    case "cta":
      return <Cta title={section.title} id={section.id} theme={theme} />;
  }
}
