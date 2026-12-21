import { useRef, useState } from "react";
import { contactInfo } from "./data/portfolio";
import { Hero, SocialLinks } from "./components/Hero";
import { Experience } from "./components/Experience";
import { About } from "./components/About";
import { Projects, Research, Collection, Spotlight, Interactive } from "./components/Projects";
import "./App.css";

const nav = { projects: "Work", experience: "Experience", research: "Research", interactive: "Interactive", about: "About", contact: "Contact" };

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  return (
    <>
      <a className="skip" href="#projects">Skip to work</a>
      <nav onKeyDown={e => { if (open && e.key === "Escape") { setOpen(false); menu.current.focus(); } }}>
        <div className="wrap nav-inner">
          <a href="#top" aria-label="Back to top" onClick={() => setOpen(false)}>
            <img width="38" height="38" src={import.meta.env.BASE_URL + "logo.png"} alt="Shivnarain Sarin" />
          </a>
          <button ref={menu} className="menu" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}><span /><span /></button>
          <div id="links" className={open ? "open" : ""}>
            {Object.entries(nav).map(([id,label]) => (
              <a key={id} href={"#" + id} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        </div>
      </nav>
      <main className="wrap">
        <Hero />
        <Projects />
        <Spotlight />
        <Experience />
        <Research />
        <Interactive />
        <Collection />
        <About />
      </main>
      <footer className="wrap" id="contact">
        <div className="eyebrow">Contact</div>
        <h2>Get in touch</h2>
        <p>Open to full-time roles in AI engineering, machine learning infrastructure and software engineering.</p>
        <div className="actions">
          <a className="primary" href={"mailto:" + contactInfo.email}>{contactInfo.email} ↗</a>
          <SocialLinks />
        </div>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
