"use client";
/* eslint-disable @next/next/no-img-element -- local portfolio assets have explicit dimensions */

import { PointerEvent, useEffect, useRef, useState } from "react";
import ProjectPhone from "./project-phone";

const words = ["useful", "thoughtful", "fun", "cool"];

const skills = [
  {
    label: "Mobile engineering",
    mark: "📱",
    copy: "I build Flutter and React Native apps that feel quick, clear, and nice to use. I’m there from the first rough flow all the way to the app stores.",
  },
  {
    label: "Mobile architecture",
    mark: "🧩",
    copy: "I enjoy the tricky mobile bits: app structure, native iOS and Android features, and those production bugs that always show up at the worst time.",
  },
  {
    label: "Rails & Vue.js",
    mark: "🧰",
    copy: "If a mobile feature needs a Rails change or a Vue.js screen, I’m happy to follow it across the stack and get the whole thing working together.",
  },
  {
    label: "Product planning",
    mark: "🗺️",
    copy: "I turn big feature ideas into specs, smaller tasks, and a plan the team can actually build. Less hand-waving, fewer surprises.",
  },
  {
    label: "Product design",
    mark: "✏️",
    copy: "I sketch flows in Figma, make them look good, and keep polishing until the shipped screen still feels like the original idea.",
  },
  {
    label: "AI in my workflow",
    mark: "🤖",
    copy: "I use Claude Code and Codex for scoping, debugging, and a second set of eyes on Flutter code. They speed up the boring bits, but I still make the calls and own what ships.",
  },
];

const experience = [
  {
    period: "Jul 2025 – Now",
    role: "Mobile Engineer II",
    company: "EasyStore",
    copy: "As Mobile Engineer II, I look after the EasyStore App POS module from architecture to production fixes. I write specs, sketch flows in Figma, build Flutter features, and jump into Vue.js when the web side needs work. I also helped the team get comfortable with Claude Code and Codex, and onboarded 3 to 5 engineers onto the mobile codebase.",
    tags: ["Flutter", "Vue.js", "Figma", "Claude Code", "Codex"],
  },
  {
    period: "Jul 2021 – Jun 2025",
    role: "Mobile Engineer I",
    company: "EasyStore",
    copy: "I helped ship Shopping App, EasyStore, and Project Unite to the App Store and Google Play, reaching 71,000+ combined downloads. I also rebuilt a core POS checkout flow around offline sync, added native receipt-printer support for iOS and Android, and handled the Rails changes that came with the mobile work.",
    tags: ["Flutter", "iOS", "Android", "Ruby on Rails"],
  },
  {
    period: "Jan 2021 – Jul 2021",
    role: "Software Engineer",
    company: "Marslab Solution",
    copy: "I stayed on after my internship to build Ufresh in a three-person team, taking care of Flutter development and release work. I also worked with React Native at Marslab, fixed stability issues, and made the shopping flow easier to follow.",
    tags: ["Flutter", "React Native", "Mobile releases"],
  },
  {
    period: "Aug 2020 – Jan 2021",
    role: "Software Engineer Intern",
    company: "Marslab Solution",
    copy: "Built web application features, supported defect testing, and introduced Gitflow to make version control and release collaboration clearer for the team.",
    tags: ["Web", "Testing", "Gitflow"],
  },
  {
    period: "2019 – 2021",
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
    decision: "I kept everyday store tasks close at hand and reused familiar patterns across the app so new features would still feel at home.",
    result: "Merchants got a quicker, more predictable way to handle day-to-day store work from their phones.",
    tags: ["Flutter", "iOS & Android", "Vue.js"],
    image: "projects/easystore-mobile.png",
    imageAlt: "EasyStore merchant dashboard shown on tablet and mobile screens",
  },
  {
    id: "workz2gether",
    number: "02",
    title: "Workz2gether",
    summary: "A cross-platform mobile workspace for assignments, task ownership, and progress.",
    problem: "Project members needed a clearer way to see their tasks, stages, and progress away from a desktop.",
    contribution: "I built the Flutter app for iOS and Android and connected its assignment and task flows to the existing Laravel API.",
    decision: "I put project stages and task status in the main flow so people could check progress without digging through a stack of screens.",
    result: "Assignments, ownership, and updates lived in one place, which made the app much easier to follow on the go.",
    tags: ["Flutter", "iOS & Android", "Laravel API"],
    image: "projects/workz2gether.png",
    imageAlt: "Workz2gether mobile screens showing project stages and assigned tasks",
  },
  {
    id: "chillibuddy",
    number: "03",
    title: "Chillibuddy",
    summary: "A local-business discovery and loyalty app with games, promotions, and rewards.",
    problem: "Local businesses needed a more engaging way to be discovered and bring customers back.",
    contribution: "I built the React Native mobile experience with Redux, including discovery, loyalty, games, promotions, and rewards flows.",
    decision: "I kept discovery, promotions, and rewards in one flow so the app felt like one experience instead of a bunch of separate features.",
    result: "People could find nearby offers, play for rewards, and come back to the same businesses without hopping between apps.",
    tags: ["React Native", "Redux", "React.js"],
    image: "projects/chillibuddy.png",
    imageAlt: "Chillibuddy mobile screens showing local food categories and promotions",
  },
];

const projectPhoneScreens = projects.map(({ id, title, image, imageAlt }) => ({ id, title, image, imageAlt }));

const sections = ["about", "experience", "work", "contact"];
const portraitMessages = [
  "Hey there 👋",
  "Good choice ✨",
  "Still curious? I like that 👀",
  "Thanks for stopping by ☕",
  "Let’s build something cool.",
];

export default function Portfolio() {
  const [wordIndex, setWordIndex] = useState(0);
  const [activeSkill, setActiveSkill] = useState(0);
  const [activeSection, setActiveSection] = useState("about");
  const [portraitMessage, setPortraitMessage] = useState(-1);
  const [showTop, setShowTop] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const showNextPortraitMessage = () => setPortraitMessage((current) => (current + 1) % portraitMessages.length);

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
                <span className="headline-lead">I like making</span>
                <span className="headline-tail">
                  <span className="changing-word" key={words[wordIndex]}>{words[wordIndex]}</span>
                  <span className="headline-stuff">stuff.</span>
                </span>
              </span>
            </h1>
            <p className="hero-lede">Mobile apps are my main thing. I also design flows, build for the web, and use AI tools where they genuinely help.</p>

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
              onClick={showNextPortraitMessage}
              role="button"
              tabIndex={0}
              aria-label="Xavier’s illustrated portrait. Activate for another message."
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  showNextPortraitMessage();
                }
              }}
            >
              <span className={`speech-bubble ${portraitMessage >= 0 ? "is-showing" : ""}`} aria-live="polite">
                {portraitMessage >= 0 ? portraitMessages[portraitMessage] : ""}
              </span>
              <img src="xavier-genmoji.png" alt="Genmoji-style portrait of Xavier in a beige blazer" width="900" height="900" />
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
            <span aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/xavier-goh1406" target="_blank" rel="noreferrer">LinkedIn</a>
            <span aria-hidden="true">·</span>
            <a href="Xavier_Goh_Resume.pdf" download>Résumé</a>
          </div>
          </aside>

          <section id="about" className="content-section intro-section" aria-labelledby="about-title">
            <p className="section-kicker" data-reveal="label">About</p>
            <div data-reveal="heading">
              <h2 id="about-title">I build the thing, then sweat the small stuff.</h2>
              <p className="large-copy">
                For more than five years, I’ve been turning product ideas into apps people can actually use. I’m happiest somewhere between a rough sketch and a finished release. First I work out how it should feel, then I make it real.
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
            <div className="experience-heading">
              <div>
                <p className="section-kicker" data-reveal="label">Experience</p>
                <h2 id="experience-title" data-reveal="heading">Good work, shipped.</h2>
              </div>
              <figure className="experience-portrait" data-reveal="portrait">
                <img
                  src="xavier-portrait.png"
                  alt="Xavier wearing a beige blazer and white shirt"
                  width="640"
                  height="800"
                  loading="lazy"
                />
              </figure>
            </div>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item" key={`${item.company}-${item.role}`} data-reveal="row">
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
            <div className="work-intro">
              <div>
                <p className="section-kicker" data-reveal="label">Selected work</p>
                <h2 id="work-title" data-reveal="heading">A few things I’ve enjoyed making.</h2>
              </div>
              <ProjectPhone screens={projectPhoneScreens} />
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <details className={`project-card project-${project.id}`} key={project.id} data-project-id={project.id} data-reveal="project">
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
