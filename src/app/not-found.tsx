import Link from "next/link";
import { Main } from "@/components/chrome/Main";
import { PageTheme } from "@/components/PageTheme";

export default function NotFound() {
  return (
    <Main>
      <PageTheme theme="ab-dark" />
      <section
        data-theme="ab-dark"
        style={{ minHeight: "100svh", display: "grid", placeContent: "center", textAlign: "center", padding: "0 var(--pad)" }}
      >
        <div className="hairline" />
        <h1 className="serif" style={{ margin: 0 }}>
          Page not found
        </h1>
        <p className="muted" style={{ marginTop: 28 }}>
          <Link className="ul" href="/">
            Back to the start
          </Link>
        </p>
      </section>
    </Main>
  );
}
