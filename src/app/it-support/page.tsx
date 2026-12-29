import type { Metadata } from "next";
import { Main } from "@/components/chrome/Main";
import { Contact } from "@/components/home/Contact";
import { OnePage } from "@/components/home/OnePage";
import { PageTheme } from "@/components/PageTheme";
import { homeIt } from "@/content/home-it";
import { IT_SUPPORT_PATH } from "@/content/paths";

export const metadata: Metadata = {
  title: "IT support",
  description:
    "Marco Yu, IT support in Richmond, BC. Resolves 20+ tickets a day for a 280-person law firm and automates the requests that keep coming back.",
  alternates: { canonical: IT_SUPPORT_PATH },
  // a version to send with IT support applications: the home page is the one for search engines
  robots: { index: false },
};

/** The one-page home with the copy and projects for IT support roles. */
export default function ItSupport() {
  return (
    <>
      <Main>
        <PageTheme theme="night" />
        <OnePage copy={homeIt} />
      </Main>
      <Contact contact={homeIt.contact} />
    </>
  );
}
