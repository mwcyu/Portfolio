import { home, type HomeCopy } from "@/content/home";
import { site } from "@/content/site";
import { Reveal } from "@/motion/Reveal";
import s from "./Contact.module.css";

/** The home page's footer: the contact block over the star field. Render it after <Main>. */
export function Contact({ contact = home.contact }: { contact?: HomeCopy["contact"] }) {
  return (
    <footer id="contact" className={s.contact} data-theme="night-deep" data-island="Contact">
      <div className={s.inner}>
        <p className={`wide ${s.label}`}>{contact.label}</p>
        <Reveal as="h2">{contact.title}</Reveal>
        <a className={`ul ${s.email}`} href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <p className={s.buttons}>
          <a className="btn" href={site.github}>
            GitHub
          </a>
          <a className="btn" href={site.linkedin}>
            LinkedIn
          </a>
          {/* placeholder: with no résumé file yet (site.resume is empty) this has no address, so it is not a link */}
          <a className="btn solid" id="resume" href={site.resume || undefined}>
            {contact.resume}
          </a>
        </p>
        <p className={`muted ${s.foot}`}>
          <span>{site.footer}</span>
          <span>{contact.place}</span>
        </p>
      </div>
    </footer>
  );
}
