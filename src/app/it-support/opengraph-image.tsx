import { site } from "@/content/site";
import { shareImage, shareSize } from "@/lib/shareImage";

export const alt = `${site.name}, IT support`;
export const size = shareSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage("IT support", "20+ tickets a day for a 280-person law firm.");
}
