import { useEffect, useMemo, useState } from "react";

const navLinks = [
  { id: "what-we-do", label: "What We Do" },
  { id: "lanes", label: "Lanes" },
  { id: "shipyard", label: "Shipyard" },
  { id: "culture", label: "Culture" },
  { id: "join", label: "Join", cta: true },
];

const marqueeItems = [
  "Learn in public",
  "Build with peers",
  "Submit the pull request",
  "Shipyard demos",
  "Give back",
];

const artifactGlyphs = "4R3T+#*x:.";
const artifactTextureRows = Array.from({ length: 30 }, (_, rowIndex) =>
  Array.from({ length: 150 }, (_, columnIndex) => {
    const seed = rowIndex * 31 + columnIndex * 17 + ((rowIndex + columnIndex) % 9) * 7;

    return artifactGlyphs[seed % artifactGlyphs.length];
  }).join("")
);

const introStats = [
  ["ESTD.", "Community-built"],
  ["FOCUS", "Open contribution"],
  ["FLAGSHIP", "Shipyard"],
  ["MODE", "Build, ship, celebrate"],
];

const heroHighlights = [
  ["01", "First PR help"],
  ["02", "Project squads"],
  ["03", "Shipyard demos"],
];

const heroActivity = [
  "New contributor joined the build circle",
  "Docs sprint opened for beginners",
  "Shipyard demo queue is warming up",
  "Maintainers reviewing first pull requests",
];

const features = [
  {
    number: "( 1 )",
    title: "Contribution onboarding",
    body: "Learn how issues, pull requests, reviews, docs, and maintainers fit together before the first contribution feels overwhelming.",
    wide: true,
  },
  {
    number: "( 2 )",
    title: "Build circles",
    body: "Find peers, ask beginner-safe questions, and turn ideas into prototypes with a community rhythm around you.",
  },
  {
    number: "( 3 )",
    title: "Project showcases",
    body: "Share the work, get feedback, celebrate momentum, and discover what other contributors are shipping.",
  },
];

const contributionLanes = [
  {
    label: "Code",
    title: "Fix, build, refactor",
    body: "Work on bugs, features, integrations, and tiny improvements that make projects stronger.",
  },
  {
    label: "Docs",
    title: "Make knowledge usable",
    body: "Improve READMEs, setup guides, examples, changelogs, and beginner-friendly explanations.",
  },
  {
    label: "Design",
    title: "Shape the interface",
    body: "Help with UI polish, visual systems, landing pages, flows, and product thinking.",
  },
  {
    label: "Review",
    title: "Learn in the open",
    body: "Practice reading code, giving feedback, testing pull requests, and asking sharper questions.",
  },
  {
    label: "Events",
    title: "Bring builders together",
    body: "Support meetups, lightning talks, demo nights, and Shipyard moments that keep momentum alive.",
  },
  {
    label: "Mentor",
    title: "Pull others forward",
    body: "Turn your learning into guidance for first-time contributors and returning builders.",
  },
];

const shipyardSteps = [
  {
    number: "01",
    title: "Collaborate",
    body: "Work with fellow developers, designers, writers, and maintainers.",
  },
  {
    number: "02",
    title: "Ship",
    body: "Launch open-source projects through a simple contribution flow.",
  },
  {
    number: "03",
    title: "Celebrate",
    body: "Showcase progress so every builder sees their work move forward.",
  },
];

const shipyardBoard = [
  {
    stage: "Before launch",
    items: ["Pick an issue", "Find a crew", "Scope the first ship"],
  },
  {
    stage: "During build",
    items: ["Pair on blockers", "Review early", "Keep commits moving"],
  },
  {
    stage: "Demo night",
    items: ["Show progress", "Collect feedback", "Celebrate contributors"],
  },
];

const useCases = [
  {
    title: "First PR?",
    body: "Start with a guided path through issues, forks, commits, and review etiquette.",
  },
  {
    title: "Project idea?",
    body: "Bring it to the community, find collaborators, and turn it into something demoable.",
  },
  {
    title: "Need feedback?",
    body: "Use showcases and build circles to test, polish, and improve before launch.",
  },
  {
    title: "Ready to help?",
    body: "Grow from contributor to mentor by helping others cross the same bridge.",
  },
];

const resourceCards = [
  {
    title: "Starter kits",
    body: "Git, GitHub, first pull requests, local setup, issue reading, and collaboration basics.",
  },
  {
    title: "Project rooms",
    body: "Small squads around ideas, repositories, experiments, and Shipyard demos.",
  },
  {
    title: "Office hours",
    body: "Ask maintainers and peers for help before a blocker turns into a dead end.",
  },
  {
    title: "Showcase notes",
    body: "Short writeups that capture what shipped, what broke, and what people learned.",
  },
];

const cultureMetrics = [
  "Always-on peer support for contributors",
  "Resource paths for self-paced learning",
  "Community events, workshops, and build sprints",
  "Public demos and launches through Shipyard",
];

const networkNodes = [
  "Discord",
  "GitHub",
  "Workshops",
  "Mentors",
  "Shipyard",
  "Resources",
  "Reviews",
  "Showcases",
  "Study circles",
  "Open issues",
  "Docs",
  "Project squads",
];

const externalLinks = [
  { href: "https://fosscu.org/", label: "Visit FOSSCU", primary: true },
  { href: "https://fosscu.org/shipyard", label: "Explore Shipyard" },
  { href: "https://fosscu.org/resources", label: "Open Resources" },
];

function App() {
  const [activeSection, setActiveSection] = useState("what-we-do");
  const repeatedMarquee = useMemo(() => [...marqueeItems, ...marqueeItems], []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 18;

    window.scrollTo({
      top: Math.max(top, 0),
      behavior: "smooth",
    });

    window.history.pushState(null, "", `#${id}`);
    setActiveSection(id);
  };

  const handleAnchorClick = (event, id) => {
    event.preventDefault();
    scrollToSection(id);
  };

  useEffect(() => {
    const watchedSections = Array.from(document.querySelectorAll("[data-watch]"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");

          if (entry.target.id && navLinks.some((link) => link.id === entry.target.id)) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: 0.18,
      }
    );

    watchedSections.forEach((section) => observer.observe(section));
    watchedSections[0]?.classList.add("is-visible");

    const initialId = window.location.hash.replace("#", "");

    if (initialId) {
      requestAnimationFrame(() => scrollToSection(initialId));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="site-bg" aria-hidden="true">
        <div className="site-bg-image" />
        <div className="site-grid" />
        <div className="orb orb-one" />
        <div className="orb orb-two" />
      </div>

      <header className="site-header">
        <a className="brand" href="#top" onClick={(event) => handleAnchorClick(event, "top")} aria-label="FOSSCU home">
          <span>FOSSCU</span>
          <small>Free and Open Source Software Community United</small>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              className={`${link.cta ? "nav-cta" : ""} ${activeSection === link.id ? "active" : ""}`.trim()}
              href={`#${link.id}`}
              key={link.id}
              onClick={(event) => handleAnchorClick(event, link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="page" id="top">
        <section className="hero watch is-visible" data-watch>
          <div className="artifact-hero" aria-label="FOSSCU">
            <h1 className="artifact-wordmark" aria-label="FOSSCU">
              <span className="artifact-wordmark-copy">fosscu</span>
              <svg className="artifact-wordmark-svg" viewBox="0 0 1400 360" aria-hidden="true">
                <defs>
                  <text
                    className="artifact-wordmark-shape"
                    dominantBaseline="middle"
                    id="artifact-fosscu-shape"
                    textAnchor="middle"
                    x="50%"
                    y="50%"
                  >
                    fosscu
                  </text>
                  <mask id="artifact-fosscu-mask" maskUnits="userSpaceOnUse">
                    <rect width="1400" height="360" fill="black" />
                    <use href="#artifact-fosscu-shape" fill="white" />
                  </mask>
                </defs>

                <g className="artifact-glyphs" mask="url(#artifact-fosscu-mask)">
                  {artifactTextureRows.map((row, index) => (
                    <text
                      key={`${row}-${index}`}
                      x={index % 2 === 0 ? -18 : -6}
                      y={18 + index * 12}
                    >
                      {row}
                    </text>
                  ))}
                </g>
              </svg>
            </h1>

            <div className="artifact-hero-meta" aria-hidden="true">
              <p>
                <span>Open source.</span>
                <span>Reimagined.</span>
              </p>
              <p>
                FOSSCU helps curious contributors learn the craft, find collaborators,
                and ship work that belongs to the commons.
              </p>
            </div>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Open source contribution crew</p>
              <h2 className="hero-heading">
                Open source,
                <span>no gatekeeping.</span>
              </h2>
              <p className="hero-lede">
                FOSSCU helps curious contributors learn the craft, find collaborators,
                and ship work that belongs to the commons.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href="#shipyard" onClick={(event) => handleAnchorClick(event, "shipyard")}>
                  Enter Shipyard
                </a>
                <a className="btn btn-secondary" href="#what-we-do" onClick={(event) => handleAnchorClick(event, "what-we-do")}>
                  See the system
                </a>
              </div>

              <div className="hero-highlight-grid" aria-label="FOSSCU quick highlights">
                {heroHighlights.map(([number, label]) => (
                  <div className="panel hero-highlight" key={label}>
                    <span>{number}</span>
                    <strong>{label}</strong>
                  </div>
                ))}
              </div>
            </div>

            <aside className="hero-stack">
              <div className="panel hero-card">
                <p className="number">( 01 )</p>
                <h2>The engine behind first PRs, real projects, and public launches.</h2>
                <p>
                  We turn contribution anxiety into a clear loop: learn the tools,
                  build with peers, ship in public, then help the next contributor.
                </p>
                <div className="signal-grid" aria-label="Contribution loop">
                  {["Fork", "Clone", "Build", "Ship"].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="panel hero-activity">
                <div className="activity-header">
                  <span>Live board</span>
                  <strong>Never idle</strong>
                </div>
                {heroActivity.map((item) => (
                  <div className="activity-row" key={item}>
                    <span />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="marquee" aria-label="FOSSCU contribution loop">
            <div className="marquee-track">
              {repeatedMarquee.map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="intro-strip watch" aria-label="FOSSCU at a glance" data-watch>
          {introStats.map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </section>

        <section className="split-statement watch" data-watch>
          <p>We</p>
          <div className="panel statement-card">
            <span>move</span>
            <strong>contributors</strong>
          </div>
          <p className="forward-word">
            <span>forwar</span>
            <span className="forward-d">d</span>
          </p>
        </section>

        <section className="content-block watch" id="what-we-do" data-watch>
          <div className="section-heading">
            <p className="eyebrow">What We Do</p>
            <h2>We make open source easier to start and harder to quit.</h2>
            <p>
              FOSSCU creates a practical path for students and builders who want to
              contribute to meaningful projects, grow technical confidence, and work
              with people who care about the same mission.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article className={`panel feature-card ${feature.wide ? "feature-card-wide" : ""}`} key={feature.title}>
                <p className="number">{feature.number}</p>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lanes watch" id="lanes" data-watch>
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Contributor Lanes</p>
              <h2>More ways to join than just writing code.</h2>
            </div>
            <p>
              A healthy open-source community needs code, docs, reviews, design,
              events, mentorship, and people who keep the room warm for newcomers.
            </p>
          </div>

          <div className="lane-grid">
            {contributionLanes.map((lane, index) => (
              <article className="panel lane-card" key={lane.label}>
                <div className="lane-card-top">
                  <span>{lane.label}</span>
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                </div>
                <h3>{lane.title}</h3>
                <p>{lane.body}</p>
              </article>
            ))}
          </div>

          <div className="panel lane-callout">
            <div>
              <span>Contribution rule</span>
              <strong>Small ships count.</strong>
            </div>
            <p>
              A typo fix, a cleaner setup guide, a reviewed pull request, or a
              five-minute demo can all move a project forward.
            </p>
          </div>
        </section>

        <section className="shipyard watch" id="shipyard" data-watch>
          <div className="panel shipyard-visual" aria-label="Shipyard launch illustration">
            <div className="dock-line" />
            <div className="ship-card">
              <span>SHIPYARD</span>
              <strong>Monthly launch deck</strong>
            </div>
            <div className="container-stack">
              {["Code", "Docs", "Demos", "PRs"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="shipyard-copy">
            <p className="eyebrow">Flagship initiative</p>
            <h2>Welcome to Shipyard.</h2>
            <p>
              Shipyard is FOSSCU&apos;s monthly gathering where open-source
              enthusiasts build, launch, and celebrate projects together.
            </p>
            <div className="steps">
              {shipyardSteps.map((step) => (
                <article key={step.title}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
            <a className="btn btn-primary" href="https://fosscu.org/shipyard" target="_blank" rel="noreferrer">
              Open Shipyard
            </a>
          </div>
        </section>

        <section className="ops-board watch" data-watch>
          <div className="section-heading">
            <p className="eyebrow">Shipyard Ops</p>
            <h2>From idea to launch deck.</h2>
            <p>
              Shipyard works best when the path is visible. The board below gives
              every builder a simple rhythm for finding work, building with peers,
              and showing what changed.
            </p>
          </div>

          <div className="ops-grid">
            {shipyardBoard.map((column, index) => (
              <article className="panel ops-card" key={column.stage}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{column.stage}</h3>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
            <div className="panel ops-terminal">
              <div className="terminal-top">
                <span />
                <span />
                <span />
              </div>
              <code>git checkout -b shipyard/first-contribution</code>
              <code>npm run build</code>
              <code>open pull request</code>
              <strong>Ready to demo.</strong>
            </div>
          </div>
        </section>

        <section className="content-block watch" data-watch>
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Use Cases</p>
              <h2>Different entry points. Same contribution runway.</h2>
            </div>
            <p>
              Whether someone is opening GitHub for the first time or preparing a
              real project for public use, FOSSCU gives them a next step.
            </p>
          </div>

          <div className="use-case-list">
            {useCases.map((item) => (
              <article key={item.title}>
                <span>{item.title}</span>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="resource-deck watch" data-watch>
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Resource Deck</p>
              <h2>Everything that keeps the contribution loop full.</h2>
            </div>
            <p>
              The website should feel alive even between major sections, so this
              deck adds more useful touchpoints for members exploring FOSSCU.
            </p>
          </div>

          <div className="deck-layout">
            <article className="panel deck-feature">
              <span>Open-source runway</span>
              <h3>Learn, build, review, ship, repeat.</h3>
              <p>
                FOSSCU helps people move from passive learning into visible
                contribution through guided resources and community accountability.
              </p>
              <div className="deck-tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>Docs</span>
                <span>Reviews</span>
                <span>Demos</span>
              </div>
            </article>

            <div className="deck-card-grid">
              {resourceCards.map((card) => (
                <article className="panel deck-card" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="network watch" id="culture" data-watch>
          <div className="section-heading">
            <p className="eyebrow">Culture</p>
            <h2 className="network-title">
              <span>A solid network</span>
              <span>that never sleeps.</span>
            </h2>
            <p>
              Around Shipyard, resources, events, and peer support, FOSSCU keeps
              builders connected beyond a single meetup. The point is not only to
              make projects. It is to grow contributors who understand
              collaboration, documentation, review, care, and the long-term habits
              that make open source work.
            </p>
          </div>

          <div className="metric-grid">
            {cultureMetrics.map((metric, index) => (
              <article className="panel metric-card" key={metric}>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <span>{metric}</span>
              </article>
            ))}
          </div>

          <div className="panel network-board">
            <div className="network-board-copy">
              <p className="eyebrow">Connected spaces</p>
              <h3>Every node points back to contribution.</h3>
              <p>
                The community becomes stronger when members can move between
                channels, repositories, events, feedback, and showcases without
                losing momentum.
              </p>
            </div>

            <div className="node-cloud" aria-label="FOSSCU network nodes">
              {networkNodes.map((node) => (
                <span key={node}>{node}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="panel cta watch" id="join" data-watch>
          <p className="eyebrow">Ready?</p>
          <h2>Bring your curiosity. We will help you find the next contribution.</h2>
          <p>
            Start with the official FOSSCU site, explore Shipyard, or jump into
            the community resources when you are ready to build.
          </p>
          <div className="actions">
            {externalLinks.map((link) => (
              <a
                className={`btn ${link.primary ? "btn-primary" : "btn-secondary"}`}
                href={link.href}
                key={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>FOSSCU</strong>
          <span>Open source contribution, built together.</span>
        </div>
        <button className="back-to-top" type="button" onClick={() => scrollToSection("top")}>
          Back to top
        </button>
      </footer>
    </>
  );
}

export default App;
