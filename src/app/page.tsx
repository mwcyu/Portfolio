import type { Metadata } from "next";
import { Main } from "@/components/chrome/Main";
import { OnePage } from "@/components/home/OnePage";
import { JsonLd } from "@/components/JsonLd";
import { PageTheme } from "@/components/PageTheme";
import { SiteFooter } from "@/components/SiteFooter";
import { site, siteUrl } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Main>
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
        <PageTheme theme="night" />
        <OnePage />
      </Main>
      <SiteFooter
        title="What do the people you support keep asking for?"
        text="I am open to AI automation developer roles and contract work. If you run an office and want to talk through a process, email me."
        id="contact"
        theme="night-deep"
      />
    </>
  );
}
