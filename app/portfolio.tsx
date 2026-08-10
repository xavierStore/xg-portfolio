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
    id: "mobile-admin",
    number: "01",
    title: "EasyStore Mobile Admin",
    label: "Merchant operations",
    summary: "A mobile workspace for merchants to handle the everyday work of running a store without reaching for a laptop.",
    contribution: "I planned and built Flutter features, sketched product flows, handled native mobile work, and followed issues from rough idea through release.",
    decision: "Keep common jobs close to the main flow and reuse familiar patterns so each new tool still feels like part of the same app.",
    result: "The app grew into a more useful daily workspace with clearer, more predictable store-management flows.",
    tags: ["Flutter", "Product planning", "Figma", "iOS & Android"],
    images: [
      { src: "projects/easystore-mobile.png", alt: "EasyStore merchant dashboard shown on tablet and mobile screens", caption: "Mobile Admin workspace" },
    ],
  },
  {
    id: "pos",
    number: "02",
    title: "EasyStore POS",
    label: "Checkout and store operations",
    summary: "A point-of-sale experience that brings checkout, payments, carts, receipts, and everyday counter work into one mobile flow.",
    contribution: "I worked on the Flutter POS module, payment integrations, local order handling, native receipt printers, product specs, and production fixes.",
    decision: "Keep provider-specific payment rules separate while giving checkout one shared lifecycle for setup, payment, verification, and failure handling.",
    result: "Order completion became local-first and sync moved to the background, cutting a common checkout path from about 7 seconds to about 1 second.",
    tags: ["Flutter", "Payments", "Local storage", "Background sync", "Native printing"],
    images: [
      { src: "projects/pos-quick-actions.png", alt: "EasyStore POS quick actions and checkout interface", caption: "Quick actions and checkout" },
      { src: "projects/pos-carts.png", alt: "EasyStore POS multiple shopping carts interface", caption: "Multiple carts" },
      { src: "projects/pos-receipt.png", alt: "Illustration of a detailed point-of-sale receipt", caption: "Receipt improvements" },
    ],
  },
  {
    id: "shopping-app",
    number: "03",
    title: "EasyStore Shopping App",
    label: "Mobile commerce",
    summary: "A dedicated shopping app that takes customers from browsing products to checkout and order updates.",
    contribution: "I helped build and ship the Flutter app, worked through shopping and order flows, and supported the releases on iOS and Android.",
    decision: "Treat browsing, checkout, and order updates as one continuous journey instead of a collection of separate screens.",
    result: "EasyStore merchants gained a mobile shopping channel that felt focused, familiar, and ready for repeat purchases.",
    tags: ["Flutter", "Mobile commerce", "iOS & Android", "App releases"],
    images: [
      { src: "projects/shopping-products.png", alt: "Shopping App product-browsing illustration", caption: "Browse products" },
      { src: "projects/shopping-checkout.png", alt: "Shopping App cart and checkout illustration", caption: "Checkout" },
      { src: "projects/shopping-orders.png", alt: "Shopping App order update illustration", caption: "Order updates" },
    ],
  },
  {
    id: "workz2gether",
    number: "04",
    title: "Workz2gether",
    label: "Team productivity",
    summary: "A cross-platform mobile workspace for assignments, task ownership, and progress.",
    contribution: "I built the Flutter app for iOS and Android and connected its assignment and task flows to the existing Laravel API.",
    decision: "I put project stages and task status in the main flow so people could check progress without digging through a stack of screens.",
    result: "Assignments, ownership, and updates lived in one place, which made the app much easier to follow on the go.",
    tags: ["Flutter", "iOS & Android", "Laravel API"],
    images: [
      { src: "projects/workz2gether.png", alt: "Workz2gether mobile screens showing project stages and assigned tasks", caption: "Project stages and assigned tasks" },
    ],
  },
  {
    id: "chillibuddy",
    number: "05",
    title: "Chillibuddy",
    label: "Discovery and loyalty",
    summary: "A local-business discovery and loyalty app with games, promotions, and rewards.",
    contribution: "I built the React Native mobile experience with Redux, including discovery, loyalty, games, promotions, and rewards flows.",
    decision: "I kept discovery, promotions, and rewards in one flow so the app felt like one experience instead of a bunch of separate features.",
    result: "People could find nearby offers, play for rewards, and come back to the same businesses without hopping between apps.",
    tags: ["React Native", "Redux", "React.js"],
    images: [
      { src: "projects/chillibuddy.png", alt: "Chillibuddy mobile screens showing local food categories and promotions", caption: "Discovery and promotions" },
    ],
  },
  {
    id: "ufresh",
    number: "06",
    title: "Ufresh",
    label: "Earlier project · Grocery commerce",
    summary: "A grocery-shopping app built by a three-person team, covering the customer journey from browsing to release.",
    contribution: "I handled Flutter development and release work, fixed stability issues, and helped make the shopping flow easier to follow.",
    decision: "Keep the main shopping path straightforward and give a small team a release process we could repeat without drama.",
    result: "We took the product from active development to a shipped mobile app while improving reliability along the way.",
    tags: ["Flutter", "Mobile releases", "Testing", "Small team"],
    images: [
      { src: "projects/ufresh-illustration.png", alt: "Concept illustration of a phone beside a grocery basket and delivery box", caption: "Concept illustration, not a product screenshot" },
    ],
  },
];

const problems = [
  {
    mark: "01",
    title: "Making many payment methods feel like one checkout",
    copy: "Each provider had its own setup, payment, verification, and failure behaviour. I moved the shared lifecycle into one structure, kept provider rules separate, and made order completion local-first so the network no longer held up every sale.",
  },
  {
    mark: "02",
    title: "Getting receipt printers to behave",
    copy: "Receipt printing crosses Flutter, native iOS and Android code, device quirks, and real counters where failure is obvious. I worked through printer integration and production issues so the feature stayed dependable outside a clean test setup.",
  },
  {
    mark: "03",
    title: "Making a growing POS module easier to change",
    copy: "As the POS feature set grew, I helped turn large requests and production problems into smaller specs, clearer module boundaries, and fixes the team could reason about without touching everything at once.",
  },
  {
    mark: "04",
    title: "Turning a rough idea into something buildable",
    copy: "I like the bit before coding too. I sketch the flow, check the awkward states, write down the decisions, and split the work into pieces that design, product, and engineering can actually discuss.",
  },
];

const aiWorkflow = [
  ["Understand", "Read the existing code, trace the real flow, and find the constraints before changing anything."],
  ["Plan", "Turn the goal into a small buildable plan with decisions, risks, and a clear finish line."],
  ["Build reusable playbooks", "Create Codex skills and project playbooks for planning, reviews, releases, reliability checks, and recurring work."],
  ["Review and ship", "Check the diff, run the tests, question the result, and own what finally goes out."],
];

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
  const [selectedImage, setSelectedImage] = useState<(typeof projects)[number]["images"][number] | null>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const imageDialogRef = useRef<HTMLDialogElement>(null);
  const showNextPortraitMessage = () => setPortraitMessage((current) => (current + 1) % portraitMessages.length);
  const openImage = (image: (typeof projects)[number]["images"][number]) => {
    setSelectedImage(image);
    window.requestAnimationFrame(() => imageDialogRef.current?.showModal());
  };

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
                <h2 id="experience-title" data-reveal="heading">Here’s what I’ve been up to.</h2>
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
                <h2 id="work-title" data-reveal="heading">Things I’ve helped build.</h2>
                <p className="work-lede" data-reveal="heading">A mix of merchant tools, checkout work, shopping apps, and earlier projects. Tap any image for a closer look.</p>
              </div>
              <ProjectPhone />
            </div>

            <nav className="work-index" aria-label="Work chapters" data-reveal="panel">
              {projects.map((project) => <a key={project.id} href={`#project-${project.id}`}>{project.number} {project.title}</a>)}
              <a href="#problems">Problems I’ve enjoyed solving</a>
              <a href="#ai-workflow">How I build with AI</a>
            </nav>

            <div className="project-list" aria-label="Product projects">
              {projects.map((project) => (
                <article id={`project-${project.id}`} className="project-row" key={project.id} data-reveal="project">
                  <div className={`project-gallery gallery-${project.images.length}`}>
                    {project.images.map((image) => (
                      <figure key={image.src}>
                        <button type="button" onClick={() => openImage(image)} aria-label={`View ${image.caption}`}>
                          <img src={image.src} alt={image.alt} width="1400" height="1000" loading="lazy" />
                        </button>
                        <figcaption>{image.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <div className="project-copy">
                    <p className="project-label"><span>{project.number}</span>{project.label}</p>
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <dl className="project-story">
                      <div><dt>My part</dt><dd>{project.contribution}</dd></div>
                      <div><dt>Key decision</dt><dd>{project.decision}</dd></div>
                      <div><dt>Result</dt><dd>{project.result}</dd></div>
                    </dl>
                    <ul className="tag-list" aria-label={`${project.title} tools`}>
                      {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <section id="problems" className="work-chapter problems-chapter" aria-labelledby="problems-title">
              <p className="section-kicker" data-reveal="label">Under the hood</p>
              <h2 id="problems-title" data-reveal="heading">Problems I’ve enjoyed solving.</h2>
              <div className="payment-flow" aria-label="Local-first point-of-sale payment flow" data-reveal="panel">
                {[
                  "Checkout",
                  "Shared payment flow",
                  "Payment providers",
                  "Local order",
                  "Background sync",
                ].map((step, index) => (
                  <span key={step}>{step}{index < 4 && <b aria-hidden="true">→</b>}</span>
                ))}
              </div>
              <div className="problem-list">
                {problems.map((problem) => (
                  <article key={problem.title} data-reveal="row">
                    <span>{problem.mark}</span>
                    <div><h3>{problem.title}</h3><p>{problem.copy}</p></div>
                  </article>
                ))}
              </div>
            </section>

            <section id="ai-workflow" className="work-chapter ai-chapter" aria-labelledby="ai-title" data-reveal="panel">
              <p className="section-kicker">How I build with AI</p>
              <h2 id="ai-title">AI is useful when the workflow is good.</h2>
              <p className="ai-lede">I use Codex and Claude Code throughout development, but I still decide the approach and own what ships. They help me understand unfamiliar code, plan changes, debug issues, review diffs, and get repetitive work out of the way.</p>
              <ol className="ai-steps">
                {aiWorkflow.map(([title, copy]) => (
                  <li key={title}><h3>{title}</h3><p>{copy}</p></li>
                ))}
              </ol>
              <p className="ai-note">The useful part is not one clever prompt. It is building a repeatable way to understand the work, make a call, check it, and leave the next task easier.</p>
            </section>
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

      <dialog
        className="image-dialog"
        ref={imageDialogRef}
        onClose={() => setSelectedImage(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button className="dialog-close" type="button" onClick={() => imageDialogRef.current?.close()} aria-label="Close image viewer">×</button>
        {selectedImage && (
          <figure>
            <img src={selectedImage.src} alt={selectedImage.alt} width="1600" height="1200" />
            <figcaption>{selectedImage.caption}</figcaption>
          </figure>
        )}
      </dialog>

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
