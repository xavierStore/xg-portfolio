"use client";

import { PointerEvent, useCallback, useEffect, useRef, useState } from "react";

const words = ["useful", "thoughtful", "fun", "cool"];

const skills = [
  {
    label: "Mobile apps",
    icon: "📱",
    copy: "I build Flutter and React Native apps that feel quick, clear, and comfortable to use.",
  },
  {
    label: "Web interfaces",
    icon: "🧩",
    copy: "I turn product ideas into focused Vue and React interfaces without unnecessary complexity.",
  },
  {
    label: "UI design",
    icon: "✏️",
    copy: "I sketch flows in Figma, test the rough edges, and keep the finished screen easy to understand.",
  },
  {
    label: "Prototyping",
    icon: "🛠️",
    copy: "I make working prototypes early so the team can learn from something real instead of guessing.",
  },
];

const experience = [
  {
    period: "2021 — Now",
    role: "Mobile Engineer II",
    company: "EasyStore",
    copy: "I own mobile POS work from idea to release. Along the way, I helped ship three production apps to 71,000+ downloads, improved a core POS task from 7 seconds to 1 second, built native receipt-printer support, and helped new engineers get moving.",
    tags: ["Flutter", "React Native", "Vue.js", "Figma"],
  },
  {
    period: "2020 — 2021",
    role: "Software Engineer",
    company: "Marslab Solution",
    copy: "In a three-person team, I built and released Ufresh, a grocery app made with Flutter. I worked across development, deployment, app stability, and the everyday details of buying something on a phone.",
    tags: ["Flutter", "Mobile", "Deployment"],
  },
  {
    period: "2019 — 2021",
    role: "Freelance Programmer",
    company: "HUAGE Enterprise",
    copy: "I turned design specifications into working features, tested releases, fixed client problems, and guided people through new functionality.",
    tags: ["Web", "Testing", "Client work"],
  },
];

const projects = [
  {
    id: "easystore",
    number: "01",
    title: "EasyStore Mobile",
    summary: "Everyday tools for running a store, made faster and easier to use.",
    details:
      "I worked across the mobile app, web platform, native device features, backend tasks, and product design. The most satisfying result was reducing a core POS task from seven seconds to one with an offline-first approach.",
    tags: ["Flutter", "iOS & Android", "Vue.js"],
    image: "/floating-phone.png",
    imageAlt: "A soft 3D phone showing a simple mobile interface",
  },
  {
    id: "workz2gether",
    number: "02",
    title: "Workz2gether",
    summary: "A cross-platform project space for assignments, tasks, and to-do lists.",
    details:
      "I built the Flutter app for iOS and Android and connected it to a Laravel backend. It brought planning, task ownership, and progress into one straightforward mobile workspace.",
    tags: ["Flutter", "Laravel", "AWS"],
    image: "/stacked-app-windows.png",
    imageAlt: "A stack of clean 3D application windows",
  },
  {
    id: "chillibuddy",
    number: "03",
    title: "Chillibuddy",
    summary: "A food discovery and rewards app built around simple, useful moments.",
    details:
      "I used React Native and Redux for the mobile experience, with Firebase Cloud Functions and a React web backend supporting discovery and rewards.",
    tags: ["React Native", "Redux", "Firebase"],
    image: "/maker-tools-cluster.png",
    imageAlt: "A soft 3D cluster of creative software tools",
  },
];

const sections = ["about", "experience", "work", "contact"];

export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const [cycling, setCycling] = useState(true);
  const [activeSkill, setActiveSkill] = useState(0);
  const [activeProject, setActiveProject] = useState("easystore");
  const [activeSection, setActiveSection] = useState("about");
  const [showHello, setShowHello] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  const replayWords = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setWordIndex(words.length - 1);
      setCycling(false);
      return;
    }
    setWordIndex(0);
    setCycling(true);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setWordIndex(words.length - 1);
      setCycling(false);
      return;
    }
    if (!cycling) return;
    const timer = window.setTimeout(() => {
      if (wordIndex === words.length - 1) {
        setCycling(false);
        return;
      }
      setWordIndex((current) => current + 1);
    }, wordIndex === words.length - 1 ? 300 : 560);
    return () => window.clearTimeout(timer);
  }, [cycling, wordIndex]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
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
        setShowTop(window.scrollY > window.innerHeight * 0.75);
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
        <aside className="hero-panel" aria-label="Introduction">
          <div className="hero-copy">
            <a className="name-mark" href="#top" aria-label="Back to the beginning">
              XG<span>.</span>
            </a>
            <p className="eyebrow">Hey, I’m Xavier <span aria-hidden="true">👋</span></p>
            <h1>
              I like making{" "}
              <button className="changing-word" onClick={replayWords} aria-label={`Replay word animation. Current word: ${words[wordIndex]}`}>
                <span key={words[wordIndex]}>{words[wordIndex]}</span>
              </button>{" "}
              stuff.
            </h1>
            <p className="hero-lede">Mobile apps are my main thing. I also design interfaces and build for the web.</p>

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
              <img src="/xavier-avatar.jpg" alt="Memoji-style portrait of Xavier" />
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

        <div className="content-column">
          <section id="about" className="content-section intro-section" aria-labelledby="about-title">
            <p className="section-kicker" data-reveal>About</p>
            <div data-reveal>
              <h2 id="about-title">I build the thing, then sweat the small stuff.</h2>
              <p className="large-copy">
                For more than five years, I’ve been turning product ideas into apps people can actually use. I’m happiest somewhere between a rough sketch and a finished release—working out how it should feel, then making it real.
              </p>
            </div>

            <div className="skill-playground" data-reveal>
              <div className="skill-tabs" role="tablist" aria-label="What I make">
                {skills.map((skill, index) => (
                  <button
                    key={skill.label}
                    type="button"
                    role="tab"
                    aria-selected={activeSkill === index}
                    aria-controls="skill-panel"
                    id={`skill-${index}`}
                    className={activeSkill === index ? "is-selected" : ""}
                    onClick={() => setActiveSkill(index)}
                  >
                    <span aria-hidden="true">{skill.icon}</span>{skill.label}
                  </button>
                ))}
              </div>
              <div id="skill-panel" className="skill-panel" role="tabpanel" aria-labelledby={`skill-${activeSkill}`} tabIndex={0}>
                <span className="skill-emoji" aria-hidden="true">{skills[activeSkill].icon}</span>
                <p>{skills[activeSkill].copy}</p>
              </div>
            </div>
          </section>

          <section id="experience" className="content-section" aria-labelledby="experience-title">
            <p className="section-kicker" data-reveal>Experience</p>
            <h2 id="experience-title" data-reveal>Good work, shipped.</h2>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={`${item.company}-${item.role}`} data-reveal>
                  <p className="timeline-period">{item.period}</p>
                  <div>
                    <h3>{item.role} <span>· {item.company}</span></h3>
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
            <p className="section-kicker" data-reveal>Selected work</p>
            <h2 id="work-title" data-reveal>A few things I’ve enjoyed making.</h2>
            <div className="project-list">
              {projects.map((project) => {
                const isOpen = activeProject === project.id;
                return (
                  <article className={`project-card project-${project.id} ${isOpen ? "is-open" : ""}`} key={project.id} data-reveal>
                    <button
                      className="project-toggle"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${project.id}-details`}
                      onClick={() => setActiveProject(isOpen ? "" : project.id)}
                    >
                      <span className="project-number">{project.number}</span>
                      <span className="project-heading">
                        <span className="project-title">{project.title}</span>
                        <span className="project-summary">{project.summary}</span>
                      </span>
                      <span className="project-plus" aria-hidden="true">+</span>
                    </button>

                    <div className="project-details" id={`${project.id}-details`}>
                      <div className="project-details-inner">
                        <div className="project-copy">
                          <p>{project.details}</p>
                          <ul className="tag-list" aria-label={`${project.title} tools`}>
                            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                          </ul>
                        </div>
                        <div className="project-art">
                          <img src={project.image} alt={project.imageAlt} />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="contact" className="content-section contact-section" aria-labelledby="contact-title" data-reveal>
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

      <button
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}
