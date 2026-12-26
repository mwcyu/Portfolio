import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageTheme } from "@/components/PageTheme";
import { Parallax } from "@/motion/Parallax";
import { Reveal } from "@/motion/Reveal";

describe("Reveal", () => {
  it("renders its text in the requested element, marked for reveal", () => {
    render(<Reveal as="h2">Hello there</Reveal>);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Hello there");
    expect(heading).toHaveAttribute("data-reveal");
  });
});

describe("Parallax", () => {
  it("renders its children", () => {
    render(<Parallax variant="row"><span>inside</span></Parallax>);
    expect(screen.getByText("inside")).toBeInTheDocument();
  });
});

describe("PageTheme", () => {
  it("outputs the theme variables for :root", () => {
    const { container } = render(<PageTheme theme="co-dark" />);
    const css = container.querySelector("style")!.textContent!;
    expect(css).toContain(":root{");
    expect(css).toContain("--bg:#36614d");
    expect(css).toContain("--fg:#ffffff");
  });
});
