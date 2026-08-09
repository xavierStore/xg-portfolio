"use client";
/* eslint-disable @next/next/no-img-element -- local portfolio assets have explicit dimensions */

import { PointerEvent, useEffect, useRef, useState } from "react";

const words = ["useful", "thoughtful", "fun", "cool"];

const skills = [
  {
    label: "Mobile engineering",
    mark: "Mobile",
    copy: "I build and maintain production Flutter and React Native apps, from core product flows and state management through App Store and Google Play releases.",
  },
  {
    label: "Mobile architecture",
    mark: "POS",
    copy: "I own mobile features end to end: shaping architecture, integrating native iOS and Android capabilities, and resolving production issues.",
  },
  {
    label: "Rails & Vue.js",
    mark: "Rails",
    copy: "I work beyond the app when a feature needs it, building Ruby on Rails backend changes and Vue.js web interfaces alongside the mobile flow.",
  },
  {
    label: "Product planning",
    mark: "Plan",
    copy: "I take feature epics from scope to ship by writing specs, breaking down the work, working through trade-offs, and keeping engineering and design aligned.",
  },
  {
    label: "Product design",
    mark: "Figma",
    copy: "I create Figma wireframes and high-fidelity screens, then carry those decisions into implementation so the finished flow stays coherent.",
  },
  {
    label: "AI-assisted development",
    mark: "AI",
    copy: "I use Claude Code, Codex, and structured prompting for feature scoping, Flutter implementation, and debugging, then verify the output before it ships.",
  },
];

const experience = [
  {
    period: "Jul 2025 — Now",
    role: "Mobile Engineer II",
    company: "EasyStore",
    badge: "Promotion",
    copy: "Promoted to own the EasyStore App POS module end to end, including architecture, feature development, and production issue resolution. I drive feature epics from scope to release, write specs, create Figma wireframes and high-fidelity mockups, contribute to the Vue.js web platform, and introduced Claude Code and Codex practices for scoping, Flutter implementation, and debugging. I also onboarded 3–5 engineers onto the mobile codebase.",
    tags: ["Flutter", "Vue.js", "Figma", "Claude Code", "Codex"],
  },
  {
    period: "Jul 2021 — Jun 2025",
    role: "Mobile Engineer I",
    company: "EasyStore",
    copy: "Shipped Shopping App, EasyStore, and Project Unite to the App Store and Google Play, reaching 71,000+ combined downloads. I reworked core POS checkout around an offline-first sync model, built native receipt-printer support for iOS and Android, and delivered Ruby on Rails backend changes alongside mobile features.",
    tags: ["Flutter", "iOS", "Android", "Ruby on Rails"],
  },
  {
    period: "Jan 2021 — Jul 2021",
    role: "Software Engineer",
    company: "Marslab Solution",
    badge: "Promotion",
    copy: "Promoted from intern and built Ufresh in a three-person team, owning Flutter development and release work. I also worked with React Native at Marslab, improved app stability, and simplified the shopping and purchase journeys.",
    tags: ["Flutter", "React Native", "Mobile releases"],
  },
  {
    period: "Aug 2020 — Jan 2021",
    role: "Software Engineer Intern",
    company: "Marslab Solution",
    copy: "Built web application features, supported defect testing, and introduced Gitflow to make version control and release collaboration clearer for the team.",
    tags: ["Web", "Testing", "Gitflow"],
  },
  {
    period: "2019 — 2021",
    role: "Freelance Programmer",
    company: "HUAGE Enterprise",
    copy: "I turned design specifications into working features, tested releases, fixed client issues, and supported people using new functionality.",
    tags: ["Web", "Testing", "Client work"],
  },
];

const projects = [
  {
    id: "easystore",
    number: "01",
    title: "EasyStore Mobile",
    summary: "A merchant app revamp that brings essential store operations into one mobile workspace.",
    problem: "Merchants needed faster access to the everyday tools they used to run their stores.",
    contribution: "I worked across the Flutter app, Vue.js web platform, native device features, Ruby on Rails backend changes, and product design.",
    decision: "I focused on dependable mobile workflows, clear information hierarchy, and reusable patterns that could support future features.",
    result: "Merchants gained a faster, more consistent way to manage essential store operations from their phones.",
    tags: ["Flutter", "iOS & Android", "Vue.js"],
    image: "/projects/easystore-mobile.png",
    imageAlt: "EasyStore merchant dashboard shown on tablet and mobile screens",
  },
  {
    id: "workz2gether",
    number: "02",
    title: "Workz2gether",
    summary: "A cross-platform mobile workspace for assignments, task ownership, and progress.",
    problem: "Project members needed a clearer way to see their tasks, stages, and progress away from a desktop.",
    contribution: "I built the Flutter app for iOS and Android and connected its assignment and task flows to the existing Laravel API.",
    decision: "I kept project stages and task status visible in the main flow so progress did not depend on several nested screens.",
    result: "The app brought assignments, ownership, and updates into one straightforward mobile workspace.",
    tags: ["Flutter", "iOS & Android", "Laravel API"],
    image: "/projects/workz2gether.png",
    imageAlt: "Workz2gether mobile screens showing project stages and assigned tasks",
  },
  {
    id: "chillibuddy",
    number: "03",
    title: "Chillibuddy",
    summary: "A local-business discovery and loyalty app with games, promotions, and rewards.",
    problem: "Local businesses needed a more engaging way to be discovered and bring customers back.",
    contribution: "I built the React Native mobile experience with Redux, including discovery, loyalty, games, promotions, and rewards flows.",
    decision: "Discovery, promotions, and rewards were kept in one mobile flow instead of being split across separate products.",
    result: "Customers could browse nearby offers, join reward activities, and return to participating businesses from one app.",
    tags: ["React Native", "Redux", "React.js"],
    image: "/projects/chillibuddy.png",
    imageAlt: "Chillibuddy mobile screens showing local food categories and promotions",
  },
];

const sections = ["about", "experience", "work", "contact"];

export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const [activeSkill, setActiveSkill] = useState(0);
  const [activeSection, setActiveSection] = useState("about");
  const [showHello, setShowHello] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setWordIndex(words.length - 1);
      return;
    }
    const timer = window.setTimeout(() => {
      setWordIndex((current) => (current + 1) % words.length);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [wordIndex]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((item) => revealObserver.observe(item));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -58%", threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const distance = document.documentElement.scrollHeight - window.innerHeight;
        const progress = distance > 0 ? Math.min(window.scrollY / distance, 1) : 0;
        progressRef.current?.style.setProperty("transform", `scaleX(${progress})`);
        setShowTop(window.scrollY > window.innerHeight * 0.9);
        frame = 0;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      root.classList.remove("motion-ready");
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const tiltPortrait = (event: PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const card = portraitRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${-y * 5}deg`);
    card.style.setProperty("--tilt-y", `${x * 6}deg`);
  };

  const resetPortrait = () => {
    portraitRef.current?.style.setProperty("--tilt-x", "0deg");
    portraitRef.current?.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <span className="scroll-progress" ref={progressRef} aria-hidden="true" />

      <main className="site-shell">
        <div className="intro-shell" id="top">
          <aside className="hero-panel" aria-label="Introduction">
          <div className="hero-copy">
            <a className="name-mark" href="#top" aria-label="Back to the beginning">
              XG<span>.</span>
            </a>
            <p className="eyebrow">Hey, I’m Xavier <span aria-hidden="true">👋</span></p>
            <h1>
              <span className="sr-only">I like making cool stuff.</span>
              <span aria-hidden="true">
                I like making{" "}
                <span className="changing-word">
                  <span key={words[wordIndex]}>{words[wordIndex]}</span>
                </span>{" "}
                stuff.
              </span>
            </h1>
            <p className="hero-lede">Mobile apps are my main thing. I also design interfaces, build for the web, and use AI to prototype, review, and ship faster.</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#work">See my work <span aria-hidden="true">↘</span></a>
              <a className="button button-secondary" href="mailto:goh1406@gmail.com">Say hello <span aria-hidden="true">→</span></a>
            </div>
          </div>

          <div className="portrait-float">
            <div
              className="portrait-card"
              ref={portraitRef}
              onPointerMove={tiltPortrait}
              onPointerLeave={resetPortrait}
              onClick={() => setShowHello((visible) => !visible)}
              role="button"
              tabIndex={0}
              aria-label="Xavier’s illustrated portrait. Activate to say hello."
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setShowHello((visible) => !visible);
                }
              }}
            >
              <span className={`speech-bubble ${showHello ? "is-showing" : ""}`} aria-live="polite">
                {showHello ? "Hey there 👋" : ""}
              </span>
              <img src="/xavier-avatar.jpg" alt="Memoji-style portrait of Xavier" width="1254" height="1254" />
              <span className="portrait-hint" aria-hidden="true">tap me</span>
            </div>
          </div>

          <nav className="section-nav" aria-label="Portfolio sections">
            {sections.map((section, index) => (
              <a key={section} className={activeSection === section ? "is-active" : ""} href={`#${section}`}>
                <span>0{index + 1}</span>{section}
              </a>
            ))}
          </nav>

          <div className="social-links">
            <a href="mailto:goh1406@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/xavier-goh1406" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="/Xavier_Goh_Resume.pdf" download>Résumé <span aria-hidden="true">↓</span></a>
          </div>
          </aside>

          <section id="about" className="content-section intro-section" aria-labelledby="about-title">
            <p className="section-kicker" data-reveal="label">About</p>
            <div data-reveal="heading">
              <h2 id="about-title">I build the thing, then sweat the small stuff.</h2>
              <p className="large-copy">
                For more than five years, I’ve been turning product ideas into apps people can actually use. I’m happiest somewhere between a rough sketch and a finished release—working out how it should feel, then making it real.
              </p>
            </div>

            <div className="skill-playground" data-reveal="panel">
              <div className="skill-tabs" aria-label="Core capabilities">
                {skills.map((skill, index) => (
                  <button
                    key={skill.label}
                    type="button"
                    aria-pressed={activeSkill === index}
                    className={activeSkill === index ? "is-selected" : ""}
                    onClick={() => setActiveSkill(index)}
                  >
                    <span className="skill-tab-mark" aria-hidden="true">{skill.mark}</span>{skill.label}
                  </button>
                ))}
              </div>
              <div id="skill-panel" className="skill-panel" aria-live="polite">
                <span className="skill-mark" aria-hidden="true">{skills[activeSkill].mark}</span>
                <p>{skills[activeSkill].copy}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="story-column">
          <section id="experience" className="content-section" aria-labelledby="experience-title">
            <p className="section-kicker" data-reveal="label">Experience</p>
            <h2 id="experience-title" data-reveal="heading">Good work, shipped.</h2>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={`${item.company}-${item.role}`} data-reveal="row">
                  <p className="timeline-period">{item.period}</p>
                  <div>
                    <h3>
                      {item.role} <span>· {item.company}</span>
                      {item.badge ? <span className="role-badge">{item.badge}</span> : null}
                    </h3>
                    <p>{item.copy}</p>
                    <ul className="tag-list" aria-label={`${item.company} tools`}>
                      {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="work" className="content-section" aria-labelledby="work-title">
            <p className="section-kicker" data-reveal="label">Selected work</p>
            <h2 id="work-title" data-reveal="heading">A few things I’ve enjoyed making.</h2>
            <div className="project-list">
              {projects.map((project) => (
                <details className={`project-card project-${project.id}`} key={project.id} data-reveal="project">
                  <summary className="project-toggle">
                    <span className="project-number">{project.number}</span>
                    <span className="project-heading">
                      <span className="project-title">{project.title}</span>
                      <span className="project-summary">{project.summary}</span>
                    </span>
                    <span className="project-plus" aria-hidden="true">+</span>
                    <span className="project-preview">
                      <img src={project.image} alt={project.imageAlt} width="1400" height="1400" loading="lazy" />
                    </span>
                  </summary>

                  <div className="project-details">
                    <dl className="project-story">
                      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                      <div><dt>My part</dt><dd>{project.contribution}</dd></div>
                      <div><dt>Key decision</dt><dd>{project.decision}</dd></div>
                      <div><dt>Result</dt><dd>{project.result}</dd></div>
                    </dl>
                    <ul className="tag-list" aria-label={`${project.title} tools`}>
                      {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section id="contact" className="content-section contact-section" aria-labelledby="contact-title" data-reveal="heading">
            <p className="section-kicker">What’s next?</p>
            <h2 id="contact-title">Have something interesting in mind?</h2>
            <p>Send me a note. I’m always happy to talk about a good idea, a tricky app, or something fun to build.</p>
            <a className="contact-link" href="mailto:goh1406@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a>
          </section>

          <footer>
            <p>Designed and built by Xavier Goh.</p>
            <p>Made with curiosity, code, and probably too much coffee <span aria-hidden="true">☕</span></p>
          </footer>
        </div>
      </main>

      <nav className={`floating-section-nav ${showTop ? "is-visible" : ""}`} aria-label="Quick section navigation">
        {sections.map((section) => (
          <a key={section} className={activeSection === section ? "is-active" : ""} href={`#${section}`}>
            {section}
          </a>
        ))}
        <a className="top-link" href="#top">Top <span aria-hidden="true">↑</span></a>
      </nav>

      <button
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        type="button"
        onClick={() => window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}
