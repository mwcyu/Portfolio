import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Row } from "@/components/sections/Row";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import type { Section } from "@/content/types";

const samples: { section: Section; text: string }[] = [
  { section: { type: "statement", title: "A statement", text: "Statement body" }, text: "Statement body" },
  { section: { type: "chapterHead", title: "A head", text: "Head body" }, text: "Head body" },
  { section: { type: "facts", items: [{ value: "~100", label: "people" }] }, text: "~100" },
  {
    section: { type: "row", art: "hook", title: ["Voice", "dictation"], body: "Row body", made: "Tools", fact: "A fact", whose: "With a teammate" },
    text: "Row body",
  },
  { section: { type: "list", title: "A list", items: [{ term: "Term", detail: "Detail" }] }, text: "Detail" },
  { section: { type: "flow", title: "A flow", steps: [{ kind: "trigger", text: "Someone asks" }], failure: "it retries." }, text: "Someone asks" },
  {
    section: { type: "arch", title: "Arch", intro: "Intro", rows: [{ part: "Browser", detail: "Next.js", owner: "Mine", sub: true }] },
    text: "Browser",
  },
  { section: { type: "quote", text: "A quote", caption: "Caption" }, text: "Caption" },
  { section: { type: "lead", text: "Lead paragraph" }, text: "Lead paragraph" },
  { section: { type: "cta", title: "Hire me", id: "contact" }, text: "Hire me" },
];

describe("SectionRenderer", () => {
  it.each(samples)("renders a $section.type section", ({ section, text }) => {
    const { container } = render(<SectionRenderer section={section} theme="hg-light" />);
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(container.querySelector('[data-theme="hg-light"]')).not.toBeNull();
  });

  it("renders a bleed section with its artwork", () => {
    const { container } = render(<SectionRenderer section={{ type: "bleed", art: "cluster" }} theme="co-light" />);
    expect(container.querySelector('[data-art="cluster"]')).not.toBeNull();
  });

  it("gives the cta its id and contact links", () => {
    const { container } = render(<SectionRenderer section={{ type: "cta", title: "Hire me", id: "contact" }} theme="ab-dark" />);
    expect(container.querySelector("#contact")).not.toBeNull();
    expect(screen.getByRole("link", { name: /email me/i })).toHaveAttribute("href", "mailto:mwc.yu@outlook.com");
  });

  it("puts a line break only between two non-empty title lines", () => {
    const { container } = render(
      <SectionRenderer section={{ type: "row", art: "rack", title: ["Homelab", ""], body: "b", made: "m" }} theme="sh-light" />,
    );
    expect(container.querySelector("h3 br")).toBeNull();
  });

  it("renders a list title as an h2 when asked, an h3 otherwise", () => {
    const list = { type: "list", title: "A list", items: [{ term: "Term", detail: "Detail" }] } satisfies Section;
    const { unmount } = render(<SectionRenderer section={list} theme="ab-light" />);
    expect(screen.getByRole("heading", { level: 3, name: "A list" })).toBeInTheDocument();
    unmount();
    render(<SectionRenderer section={{ ...list, heading: "h2" }} theme="ab-light" />);
    expect(screen.getByRole("heading", { level: 2, name: "A list" })).toBeInTheDocument();
  });

  it("numbers flow steps in order and marks the step a person takes", () => {
    const { container } = render(
      <SectionRenderer
        section={{ type: "flow", title: "A flow", steps: [{ kind: "trigger", text: "Asked" }, { kind: "human", text: "Approved" }], failure: "it retries." }}
        theme="hg-light"
      />,
    );
    const steps = [...container.querySelectorAll("ol > li")];
    expect(steps.map((li) => li.querySelector("span")!.textContent)).toEqual(["1 Trigger", "2 Person"]);
    expect(steps[0].className).toBe("");
    expect(steps[1].className).not.toBe("");
    expect(screen.getByText(/it retries/)).toBeInTheDocument();
  });

  it("gives a row its anchor id and keeps internal links on the site", () => {
    const { container } = render(
      <SectionRenderer
        section={{ type: "row", id: "a-row", art: "hook", title: ["A", "row"], body: "b", made: "m", link: { href: "/harper-grey#a-row", label: "Read it" } }}
        theme="hg-light"
      />,
    );
    expect(container.querySelector("section#a-row")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Read it" })).toHaveAttribute("href", "/harper-grey#a-row");
  });

  it("renders a row link when given", () => {
    render(
      <SectionRenderer
        section={{ type: "row", art: "calendar", title: ["Roll call", "bot"], body: "b", made: "m", link: { href: "https://example.com", label: "See the code" } }}
        theme="sh-light"
      />,
    );
    expect(screen.getByRole("link", { name: "See the code" })).toHaveAttribute("href", "https://example.com");
  });
});

describe("Row with a diagram", () => {
  it("lists the steps as text and leaves the motif out of the artwork", () => {
    const { container } = render(
      <Row
        art="hook"
        title={["Phishing", "triage"]}
        body="Body"
        made="Python"
        theme="night"
        diagram={{ title: "How it works", steps: [{ by: "Person", text: "Someone reports it" }] }}
      />,
    );
    expect(screen.getByRole("listitem")).toHaveTextContent("Someone reports it");
    expect(container.querySelector('[data-art="hook"] path')).toBeNull();
  });
});
