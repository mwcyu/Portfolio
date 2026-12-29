import type { Metadata } from "next";
import { Main } from "@/components/chrome/Main";
import { Contact } from "@/components/home/Contact";
import { OnePage } from "@/components/home/OnePage";
import { JsonLd } from "@/components/JsonLd";
import { PageTheme } from "@/components/PageTheme";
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
      <Contact />
    </>
  );
}
