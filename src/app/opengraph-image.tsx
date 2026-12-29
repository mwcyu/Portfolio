import { site } from "@/content/site";
import { shareImage, shareSize } from "@/lib/shareImage";

export const alt = `${site.name}, ${site.role}`;
export const size = shareSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage(site.role, site.shareLine);
}
