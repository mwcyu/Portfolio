import { about } from "./about";
import { competitions } from "./competitions";
import { harperGrey } from "./harper-grey";
import { sideProjects } from "./side-projects";
import type { Chapter } from "./types";

export const chapters: Chapter[] = [harperGrey, competitions, sideProjects, about];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}

/** True on the legacy home and its chapter pages, which keep the menu and overlay they were built with. */
export function isLegacy(pathname: string) {
  return pathname === "/legacy" || getChapter(pathname.slice(1)) !== undefined;
}
