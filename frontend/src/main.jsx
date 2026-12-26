import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { DiscordLogo, UploadSimple, LinkSimple, ShieldCheck, Check, GithubLogo, CaretRight, Cursor, HardDrives, LockSimple } from "@phosphor-icons/react";
import "./styles.css";

const DISCORD_CLIENT_ID = import.meta.env.VITE_DISCORD_CLIENT_ID || "";
const GITHUB_URL = "https://github.com/Bucksmon/GTAW-Image-Manager-Web";

const serverInstallUrl = DISCORD_CLIENT_ID
  ? `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(DISCORD_CLIENT_ID)}&scope=bot%20applications.commands&permissions=343597468736&integration_type=0`
  : "https://discord.com/developers/applications";

function Icon({ name, size = 20 }) {
  const icons = {
    discord: DiscordLogo, upload: UploadSimple, link: LinkSimple,
    shield: ShieldCheck, check: Check, github: GithubLogo,
    chevron: CaretRight, cursor: Cursor, server: HardDrives, lock: LockSimple
  };
  const Glyph = icons[name] || Check;
  return <Glyph size={size} weight="regular" aria-hidden="true" />;
}

function RevealOnScroll({ children, className = "" }) {
  const [visible, setVisible] = useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-on-scroll ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function App() {
  const [copied, setCopied] = useState(false);
  const [faq, setFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText("Right-click → Apps → Approve Screenshot");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const faqItems = useMemo(() => [
    ["Do I need to open a website to upload?", "No. The workflow is entirely inside Discord. Add the app, run /setup, choose one approval channel and one approver role, then post screenshots there."],
    ["How does approval work?", "An authorized approver right-clicks the screenshot message and chooses Apps → Approve Screenshot. The bot validates the server configuration and processes the image."],
    ["What do I get back?", "Approved images are posted into the uploader's private Discord thread with direct links and grouped BBCode for Cloudinary and ImgBB."],
    ["Can the same screenshot be approved twice?", "No. Approved messages are tracked in the database. Trying to approve one again returns an already-approved message and marks the original screenshot with a checkmark."],
    ["Who can configure a server?", "Only members with the Discord Manage Server permission can use /setup or /disable. Each server has its own approval channel and approver role."],
    ["Why is there still a website?", "The website is only the public landing and install page. Uploading, approval, hosting and database operations happen through the Discord app and private backend."]
  ], []);

  return (
    <div className="site">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="nav">
        <a className="brand" href="#top" aria-label="GTAW Image Manager home">
          <span className="brand-mark">G</span>
          <span><strong>GTAW Image Manager</strong><small>Screenshot tools for the community</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span/><span/>
        </button>
        <nav className={`nav-links ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#how" onClick={() => setMobileMenuOpen(false)}>How it works</a>
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer"><Icon name="github" size={16}/> GitHub</a>
        </nav>
        <a className="button button-primary nav-cta" href={serverInstallUrl} target="_blank" rel="noreferrer">
          <Icon name="discord" size={17}/> Add to Discord
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy-column">
            <div className="eyebrow reveal"><span className="eyebrow-mark"/> MADE FOR THE GTAW COMMUNITY</div>
            <h1 className="reveal delay-1">Your screenshots.<br/><em>Forum ready.</em></h1>
            <p className="hero-copy reveal delay-2">
              Send a screenshot in Discord. Once it is approved, your hosted image links and ready-to-paste BBCode come straight back to your private thread.
            </p>
            <div className="hero-actions reveal delay-3">
              <a className="button button-primary large" href={serverInstallUrl} target="_blank" rel="noreferrer">
                <Icon name="discord" size={18}/> Add to Discord
              </a>
              <a className="button button-secondary large" href="#how">See how it works <Icon name="chevron" size={16}/></a>
            </div>
            <div className="hero-meta reveal delay-4">
              <span><Icon name="check" size={15}/> No separate upload site</span>
              <span><Icon name="lock" size={15}/> Private result thread</span>
            </div>
          </div>
          <div className="hero-visual reveal delay-3" aria-label="Illustration of a Discord screenshot approval flow">
            <div className="visual-caption"><span className="visual-dot"/> THE WORKFLOW, IN DISCORD</div>
            <div className="discord-window">
              <div className="discord-window-bar"><span/><span/><span/><b># screenshots</b></div>
              <div className="discord-window-body">
                <span className="discord-avatar">B</span>
                <div className="discord-message">
                  <div className="discord-username">Bucksmon <small>MEMBER</small><time>Today at 14:32</time></div>
                  <div className="game-shot">
                    <div className="shot-sky"/><div className="shot-sun"/><div className="shot-city"/><div className="shot-road"/>
                    <span className="shot-label">GTAW · SCREENSHOT</span>
                  </div>
                  <div className="interaction-menu">
                    <span className="interaction-cursor"><Icon name="cursor" size={15}/></span>
                    <span><b>Apps</b><small>Approve Screenshot</small></span>
                    <Icon name="chevron" size={15}/>
                  </div>
                </div>
              </div>
            </div>
            <div className="visual-note"><span>✓</span><div><b>Approved</b><small>Links sent privately</small></div></div>
          </div>
        </section>
        <section className="product-showcase" aria-label="Product preview">
          <div className="showcase-heading">
            <div className="showcase-eyebrow"><span/> THE WORKFLOW</div>
            <h2>Screenshot sharing,<br/><strong>without the extra steps.</strong></h2>
            <p>One place to submit. A clear approval step. Your links, ready when you need them.</p>
          </div>
          <div className="showcase-stage">
            <div className="showcase-side showcase-side-left" aria-hidden="true">
              <div className="side-top"><i/><i/><i/></div>
              <div className="side-line short"/><div className="side-line"/><div className="side-line medium"/>
              <div className="side-toggle"><span/> Active</div>
              <div className="side-panel"><small>APPROVAL CHANNEL</small><b># screenshots</b><small>APPROVER ROLE</small><b>@Screenshot Team</b></div>
            </div>
            <div className="showcase-browser">
              <div className="browser-chrome"><div className="browser-lights"><i/><i/><i/></div><div className="browser-address"><span/> discord.com/channels/your-server</div><div className="browser-actions">↗　＋　▢</div></div>
              <div className="mock-dashboard">
                <aside className="mock-sidebar">
                  <div className="mock-brand"><span>G</span> GTAW <small>IMAGE MANAGER</small></div>
                  <div className="mock-server">◈　 Your server　⌄</div>
                  <small className="mock-label">SERVER</small>
                  <div className="mock-nav active">▣　 Overview</div>
                  <div className="mock-nav">♧　 Screenshot queue</div>
                  <div className="mock-nav">⚙　 Configuration</div>
                  <small className="mock-label">COMMUNITY</small>
                  <div className="mock-nav">♙　 Approver roles</div>
                  <div className="mock-nav">↗　 Help & commands</div>
                  <div className="mock-sidebar-foot"><span>B</span><div><b>Bucksmon</b><small>Server admin</small></div></div>
                </aside>
                <div className="mock-content">
                  <div className="mock-content-head"><div><small>SERVER SETTINGS / OVERVIEW</small><h3>Screenshot approvals</h3></div><span className="mock-live"><i/> CONFIGURED</span></div>
                  <p className="mock-intro">Your server is ready to receive and process screenshots.</p>
                  <div className="mock-stats"><div><small>APPROVAL CHANNEL</small><b># screenshots</b><em>Connected</em></div><div><small>APPROVER ROLE</small><b>Screenshot Team</b><em>1 role selected</em></div></div>
                  <div className="mock-queue-head"><b>Latest activity</b><span>View all　↗</span></div>
                  <div className="mock-activity"><span className="mock-file">▧</span><div><b>Screenshot approved</b><small>Submitted by Bucksmon · just now</small></div><em>Complete</em></div>
                  <div className="mock-activity"><span className="mock-file">▧</span><div><b>Links delivered privately</b><small>Cloudinary + ImgBB · just now</small></div><em>Delivered</em></div>
                  <div className="mock-command"><span>⌘</span><div><b>Quick action</b><small>Right-click an image → Apps → Approve Screenshot</small></div><span className="mock-arrow">↗</span></div>
                </div>
              </div>
            </div>
            <div className="showcase-side showcase-side-right" aria-hidden="true">
              <div className="side-top"><i/><i/><i/></div>
              <div className="side-editor"><small>DELIVERY PREVIEW</small><b>Private result thread</b><div className="side-code">[img] hosted-image.png [/img]</div><div className="side-code">Direct image URL　↗</div><div className="side-success">✓　Upload complete</div></div>
            </div>
          </div>
          <div className="showcase-foot"><span><i/> BUILT AROUND YOUR DISCORD SERVER</span><span>NO SEPARATE UPLOAD DASHBOARD REQUIRED</span></div>
        </section>
        <RevealOnScroll><section id="how" className="how section lazy-section">
          <div className="section-heading">
            <div className="eyebrow">HOW IT WORKS</div>
            <h2>A simple route from game to forum.</h2>
            <p>No extra upload site. Just a few steps in the Discord server you already use.</p>
          </div>

          <div className="steps">
            <article className="step scroll-card">
              <div className="step-number">01</div>
              <div className="step-icon"><Icon name="discord" size={22}/></div>
              <span className="step-caption">SET UP ONCE</span>
              <h3>Choose your channel</h3>
              <p>A member with <strong>Manage Server</strong> runs <code>/setup</code> and selects one screenshot channel and one approver role.</p>
            </article>
            <article className="step featured-step scroll-card">
              <div className="step-number">02</div>
              <div className="step-icon"><Icon name="cursor" size={22}/></div>
              <span className="step-caption">WHEN YOU'RE READY</span>
              <h3>Approve the screenshot</h3>
              <p>An authorized approver right-clicks the image and chooses <strong>Apps → Approve Screenshot</strong>.</p>
            </article>
            <article className="step scroll-card">
              <div className="step-number">03</div>
              <div className="step-icon"><Icon name="link" size={22}/></div>
              <span className="step-caption">BACK IN YOUR THREAD</span>
              <h3>Copy, post, done</h3>
              <p>Hosted image URLs and grouped BBCode arrive in the uploader's private Discord thread, ready for the forum.</p>
            </article>          </div>
        </section></RevealOnScroll>

        <RevealOnScroll><section id="features" className="features section lazy-section">
          <div className="section-heading">
            <div className="eyebrow">MADE FOR THE FLOW</div>
            <h2>The useful bits, without the busywork.</h2>
          </div>

          <div className="feature-grid">
            <article className="scroll-card">
              <span className="feature-icon"><Icon name="discord" size={20}/></span>
              <h3>Discord-first</h3>
              <p>No upload dashboard for the core workflow. Post, approve and receive your links without leaving Discord.</p>
            </article>
            <article className="scroll-card">
              <span className="feature-icon"><Icon name="cursor" size={20}/></span>
              <h3>Controlled approvals</h3>
              <p>Each server chooses one approval channel and one role. Only authorized members can approve screenshots.</p>
            </article>
            <article className="scroll-card">
              <span className="feature-icon"><Icon name="link" size={20}/></span>
              <h3>Forum-ready output</h3>
              <p>Get direct image URLs and grouped BBCode in a clean format that is easy to paste into GTAW forum posts.</p>
            </article>
            <article className="scroll-card">
              <span className="feature-icon"><Icon name="lock" size={20}/></span>
              <h3>Private by design</h3>
              <p>Results go to the uploader's private Discord thread. Provider credentials and database access stay server-side.</p>
            </article>
            <article className="scroll-card">
              <span className="feature-icon"><Icon name="server" size={20}/></span>
              <h3>Server-specific configuration</h3>
              <p>Every server stores its own approval channel and role. Nothing is hard-coded for one community.</p>
            </article>
            <article className="scroll-card">
              <span className="feature-icon"><Icon name="shield" size={20}/></span>
              <h3>Serverless backend</h3>
              <p>Discord interactions are handled over HTTPS by the backend. There is no always-on Gateway worker to keep running.</p>
            </article>
          </div>
        </section></RevealOnScroll>

        <RevealOnScroll><section className="demo section lazy-section">
          <div className="demo-panel">
            <div className="demo-copy">
              <div className="eyebrow">THE DISCORD FLOW</div>
              <h2>A cleaner way to share your shots.</h2>
              <p>Your approved screenshots come back as hosted links and forum-ready BBCode.</p>
              <button className="command-row" onClick={copyText}>
                <span>Right-click → Apps → Approve Screenshot</span>
                <b>{copied ? "Copied!" : "Copy"}</b>
              </button>
            </div>

            <div className="discord-card">
              <div className="message-head">
                <span className="bot-avatar">G</span>
                <div><strong>GTAW Image Manager</strong><small>APP</small></div>
                <span className="status-pill">✓ APPROVED</span>
              </div>
              <div className="message-body">
                <strong>☑️ Approved screenshot upload complete.</strong>

                <div className="provider-block">
                  <div className="provider-title">Cloudinary</div>
                  <span className="label">Links</span>
                  <code>https://res.cloudinary.com/.../screenshot-1.png</code>
                  <code>https://res.cloudinary.com/.../screenshot-2.png</code>
                  <span className="label">BBCode</span>
                  <code>[img]https://res.cloudinary.com/.../screenshot-1.png[/img]</code>
                  <code>[img]https://res.cloudinary.com/.../screenshot-2.png[/img]</code>
                </div>

                <div className="provider-block">
                  <div className="provider-title">ImgBB</div>
                  <span className="label">Links</span>
                  <code>https://i.ibb.co/.../screenshot-1.png</code>
                  <code>https://i.ibb.co/.../screenshot-2.png</code>
                  <span className="label">BBCode</span>
                  <code>[img]https://i.ibb.co/.../screenshot-1.png[/img]</code>
                  <code>[img]https://i.ibb.co/.../screenshot-2.png[/img]</code>
                </div>
              </div>
            </div>
          </div>
        </section></RevealOnScroll>

        <RevealOnScroll><section id="faq" className="faq section lazy-section">
          <div className="section-heading">
            <div className="eyebrow">FAQ</div>
            <h2>A few things worth knowing.</h2>
          </div>

          <div className="faq-list">
            {faqItems.map(([question, answer], index) => (
              <button
                key={question}
                className={`faq-item ${faq === index ? "open" : ""}`}
                onClick={() => setFaq(faq === index ? -1 : index)}
                aria-expanded={faq === index}
              >
                <span>
                  <strong>{question}</strong>
                  {faq === index && <small>{answer}</small>}
                </span>
                <span className="faq-icon"><Icon name="chevron" size={17}/></span>
              </button>
            ))}
          </div>
        </section></RevealOnScroll>
      </main>

      <footer className="footer">
        <div>
          <strong>GTAW Image Manager</strong>
          <span>Discord-first screenshot hosting for GTAW players.</span>
        </div>
        <div className="footer-links">
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">Source</a>
          <a href={serverInstallUrl} target="_blank" rel="noreferrer">Add to Discord</a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
