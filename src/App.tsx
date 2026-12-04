import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock3,
  Code2,
  Cpu,
  Factory,
  Globe2,
  Layers3,
  Mail,
  Menu,
  Network,
  Play,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

type Solution = {
  id: string;
  label: string;
  title: string;
  description: string;
  bullets: string[];
  metric: string;
  metricLabel: string;
  icon: LucideIcon;
};

type FAQ = {
  question: string;
  answer: string;
};

const solutions: Solution[] = [
  {
    id: 'intelligence',
    label: 'Intelligent software',
    title: 'Turn complex signals into clear decisions.',
    description:
      'We design AI products that connect your data, your people, and your customers around the moments that matter most.',
    bullets: ['Custom copilots and agents', 'Document and knowledge intelligence', 'Predictive analytics and recommendations'],
    metric: '3.4×',
    metricLabel: 'faster time to insight',
    icon: BrainCircuit,
  },
  {
    id: 'automation',
    label: 'Smart automation',
    title: 'Give your best people better leverage.',
    description:
      'From first workflow to full-scale orchestration, we build dependable automation that removes friction without removing control.',
    bullets: ['Workflow and process automation', 'AI-powered quality operations', 'Human-in-the-loop systems'],
    metric: '42%',
    metricLabel: 'less manual work',
    icon: Zap,
  },
  {
    id: 'strategy',
    label: 'AI advisory',
    title: 'Move from AI curiosity to confident action.',
    description:
      'A practical path from opportunity mapping to production. We help you prioritize the work that will compound over time.',
    bullets: ['AI opportunity mapping', 'Data and model readiness', 'Responsible AI operating models'],
    metric: '90 days',
    metricLabel: 'to a working pilot',
    icon: Layers3,
  },
];

const faqs: FAQ[] = [
  {
    question: 'What kind of companies do you work with?',
    answer:
      'We work with ambitious teams across manufacturing, logistics, healthcare, financial services, and modern commerce. The common thread is a real operational problem worth solving with intelligence.',
  },
  {
    question: 'Do you build on top of our existing systems?',
    answer:
      'Yes. Our work is designed to fit the tools and data your team already relies on. We connect to existing systems first, then create the missing layer of intelligence and automation around them.',
  },
  {
    question: 'How quickly can we start?',
    answer:
      'Most engagements begin with a focused discovery sprint. Within a few weeks, you will have a prioritized opportunity map, a clear technical direction, and a practical first release to build toward.',
  },
  {
    question: 'How do you approach responsible AI?',
    answer:
      'We build for explainability, permissions, human oversight, and measurable outcomes from day one. Reliable AI is not an add-on; it is part of how the product is designed.',
  },
];

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand ${compact ? 'brand--compact' : ''}`} href="#top" aria-label="CoreMind home">
      <span className="brand__mark">
        <img src="/image copy.png" alt="" />
      </span>
      <span className="brand__type">
        <strong>CoreMind</strong>
        <small>AI Engineering</small>
      </span>
    </a>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSolution, setActiveSolution] = useState('intelligence');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  const selectedSolution = solutions.find((solution) => solution.id === activeSolution) ?? solutions[0];
  const SelectedIcon = selectedSolution.icon;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('success');
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <div className="announcement">
        <div className="container announcement__inner">
          <span className="announcement__dot" />
          <span>Now building the future of smarter business</span>
          <a href="#contact">Start a conversation <ArrowUpRight size={14} /></a>
        </div>
      </div>

      <header className="site-header">
        <div className="container header__inner">
          <BrandMark />
          <nav className={`main-nav ${mobileMenuOpen ? 'main-nav--open' : ''}`} aria-label="Primary navigation">
            <a href="#solutions" onClick={closeMobileMenu}>Solutions</a>
            <a href="#approach" onClick={closeMobileMenu}>Our approach</a>
            <a href="#work" onClick={closeMobileMenu}>Selected work</a>
            <a href="#about" onClick={closeMobileMenu}>About us</a>
            <a className="nav__mobile-cta" href="#contact" onClick={closeMobileMenu}>Talk to us <ArrowUpRight size={16} /></a>
          </nav>
          <a className="button button--small button--outline header__cta" href="#contact">Talk to us <ArrowUpRight size={16} /></a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-grid" aria-hidden="true" />
          <div className="orb orb--one" aria-hidden="true" />
          <div className="orb orb--two" aria-hidden="true" />
          <div className="container hero__content">
            <div className="hero__copy reveal-up">
              <div className="eyebrow"><span className="eyebrow__line" /> Built for what comes next</div>
              <h1>Intelligence<br /><em>with intent.</em></h1>
              <p className="hero__lead">
                CoreMind partners with forward-thinking teams to turn AI into software, systems, and momentum that make a measurable difference.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#contact">Explore a partnership <ArrowRight size={17} /></a>
                <a className="text-link" href="#work"><span className="play-icon"><Play size={13} fill="currentColor" /></span> See our work</a>
              </div>
              <div className="hero__proof">
                <div className="proof-avatars" aria-hidden="true"><span>R</span><span>A</span><span>S</span><span>+</span></div>
                <p><strong>Built with ambitious teams</strong><br />Across India and around the world</p>
              </div>
            </div>
            <div className="hero__visual reveal-up reveal-up--delay">
              <div className="visual__halo" aria-hidden="true" />
              <div className="hero-card">
                <div className="hero-card__topline"><span>CoreMind / 01</span><span>Signal intelligence</span></div>
                <img src="/image.png" alt="CoreMind AI Engineering emblem" />
                <div className="hero-card__caption">
                  <span>Make complexity<br /><strong>work for you.</strong></span>
                  <span className="hero-card__arrow"><ArrowUpRight size={20} /></span>
                </div>
              </div>
              <div className="floating-note floating-note--top"><span className="status-dot" /> Systems that think ahead</div>
              <div className="floating-note floating-note--bottom"><span>01</span> Human-led. AI-powered.</div>
            </div>
          </div>
          <div className="container hero__scroll"><span>Scroll to explore</span><span className="scroll-line" /></div>
        </section>

        <section className="signal-strip" aria-label="CoreMind capabilities">
          <div className="container signal-strip__inner">
            <span>Applied intelligence</span><Circle size={5} fill="currentColor" />
            <span>Human-centered systems</span><Circle size={5} fill="currentColor" />
            <span>Built for impact</span><Circle size={5} fill="currentColor" />
            <span>CoreMind AI Engineering</span>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="container intro-grid">
            <div className="section-label"><span>01</span><span className="section-label__line" /><span>Why CoreMind</span></div>
            <div className="intro__copy">
              <p className="eyebrow">The new advantage</p>
              <h2>AI is everywhere.<br /><span>Impact is rare.</span></h2>
              <p className="large-copy">The winners will not be the teams that talk about AI the most. They will be the ones that turn it into a quiet, compounding advantage for their people and their customers.</p>
              <a className="text-link text-link--dark" href="#solutions">Discover our capabilities <ArrowUpRight size={16} /></a>
            </div>
            <div className="intro__aside">
              <div className="aside-card">
                <div className="aside-card__icon"><Network size={22} /></div>
                <span className="aside-card__number">01</span>
                <h3>Connect the dots.</h3>
                <p>We find the signal hiding between data, decisions, and daily work.</p>
              </div>
              <div className="aside-card aside-card--dark">
                <div className="aside-card__icon"><Cpu size={22} /></div>
                <span className="aside-card__number">02</span>
                <h3>Build what matters.</h3>
                <p>Focused products that move from a good idea to a working advantage.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="solutions-section section-pad section-pad--dark" id="solutions">
          <div className="container">
            <div className="section-heading section-heading--light">
              <div><div className="eyebrow"><span className="eyebrow__line" /> What we do</div><h2>Designed for the<br /><em>real world.</em></h2></div>
              <p>Whether you need a smarter operation, a new product, or a clear path forward, we bring strategy and engineering together.</p>
            </div>
            <div className="solutions-layout">
              <div className="solution-tabs" role="tablist" aria-label="CoreMind solutions">
                {solutions.map((solution, index) => {
                  const Icon = solution.icon;
                  return (
                    <button
                      className={`solution-tab ${activeSolution === solution.id ? 'solution-tab--active' : ''}`}
                      key={solution.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSolution === solution.id}
                      onClick={() => setActiveSolution(solution.id)}
                    >
                      <span className="solution-tab__number">0{index + 1}</span>
                      <span className="solution-tab__title"><Icon size={18} />{solution.label}</span>
                      <ChevronRight size={18} className="solution-tab__arrow" />
                    </button>
                  );
                })}
                <div className="tab-quote"><Sparkles size={17} /><span>“The best AI feels less like a feature and more like a better way of working.”</span></div>
              </div>
              <div className="solution-detail" role="tabpanel">
                <div className="solution-detail__visual"><div className="detail-grid" aria-hidden="true" /><SelectedIcon size={48} strokeWidth={1.2} /><span className="detail-visual__label">CoreMind / applied intelligence</span><span className="detail-visual__code">{selectedSolution.id.toUpperCase()}_SYS</span></div>
                <div className="solution-detail__copy">
                  <div className="eyebrow eyebrow--teal">{selectedSolution.label}</div>
                  <h3>{selectedSolution.title}</h3>
                  <p>{selectedSolution.description}</p>
                  <ul>{selectedSolution.bullets.map((bullet) => <li key={bullet}><Check size={16} /> {bullet}</li>)}</ul>
                  <div className="solution-detail__metric"><strong>{selectedSolution.metric}</strong><span>{selectedSolution.metricLabel}</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="approach-section section-pad" id="approach">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow__line" /> How we work</div><h2>Clarity first.<br /><span>Then momentum.</span></h2></div>
              <p>Big transformation starts with a sharp question. Our approach keeps every step grounded in your people, your operations, and the result you need to create.</p>
            </div>
            <div className="approach-steps">
              <div className="approach-step"><span className="approach-step__number">01</span><div className="approach-step__icon"><Globe2 size={22} /></div><h3>Find the signal</h3><p>We map the opportunities hiding in your customer experience and core operations.</p><a href="#contact">Explore <ArrowUpRight size={15} /></a></div>
              <div className="approach-step approach-step--featured"><span className="approach-step__number">02</span><div className="approach-step__icon"><Code2 size={22} /></div><h3>Make it real</h3><p>We design and ship a focused product your team can use, measure, and believe in.</p><a href="#contact">Explore <ArrowUpRight size={15} /></a></div>
              <div className="approach-step"><span className="approach-step__number">03</span><div className="approach-step__icon"><Factory size={22} /></div><h3>Scale the impact</h3><p>We build the foundations, habits, and systems that let good work compound.</p><a href="#contact">Explore <ArrowUpRight size={15} /></a></div>
            </div>
          </div>
        </section>

        <section className="work-section section-pad section-pad--tint" id="work">
          <div className="container">
            <div className="work-header"><div><div className="eyebrow"><span className="eyebrow__line" /> Selected work</div><h2>Built to be<br /><em>useful.</em></h2></div><a className="text-link text-link--dark" href="#contact">See what we can build <ArrowUpRight size={16} /></a></div>
            <div className="work-feature">
              <div className="work-feature__image"><img src="/image copy 3.png" alt="CoreMind AI systems and automation campaign" /><div className="image-stamp"><ShieldCheck size={17} /> Made for measurable change</div></div>
              <div className="work-feature__copy"><span className="project-kicker">01 / Intelligent operations</span><h3>From scattered data to a single source of momentum.</h3><p>We helped a growing operations team see the full picture, automate the repetitive, and make better decisions before the day got away from them.</p><div className="project-stats"><div><strong>58%</strong><span>faster reporting</span></div><div><strong>4 wks</strong><span>to first release</span></div></div><a className="button button--dark" href="#contact">Read the story <ArrowUpRight size={16} /></a></div>
            </div>
            <div className="work-cards"><div className="work-card"><span>02 / Customer intelligence</span><h3>Making every customer interaction feel considered.</h3><a href="#contact">View capability <ArrowUpRight size={16} /></a></div><div className="work-card work-card--image"><img src="/image copy 2.png" alt="CoreMind intelligent automation campaign" /><span>03 / Smarter systems</span></div></div>
          </div>
        </section>

        <section className="principles-section section-pad">
          <div className="container principles-grid"><div className="principles__intro"><div className="eyebrow"><span className="eyebrow__line" /> Our point of view</div><h2>Technology is only powerful when it feels <em>human.</em></h2><p>We believe the best systems give people more agency, more clarity, and more room to do work they are proud of.</p></div><div className="principles-list"><div><span>01</span><h3>Useful over impressive</h3><p>Every capability earns its place by creating a better outcome.</p></div><div><span>02</span><h3>Trust is a feature</h3><p>Clear guardrails and explainable decisions are designed in from day one.</p></div><div><span>03</span><h3>Progress over theatre</h3><p>We ship, learn, and improve in the open with the people closest to the work.</p></div></div></div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-grid">
            <div className="contact__intro"><div className="eyebrow"><span className="eyebrow__line" /> Start a conversation</div><h2>Have a problem<br />worth <em>solving?</em></h2><p>Tell us what you are trying to make better. We will bring the right questions, a clear point of view, and a plan you can act on.</p><div className="contact__details"><span><Mail size={17} /> hello@coremind.ai</span><span><Clock3 size={17} /> Response within 2 business days</span></div></div>
            <div className="contact-card">
              {formStatus === 'success' ? <div className="form-success"><div className="success-icon"><Check size={24} /></div><h3>Your note is on its way.</h3><p>Thanks for reaching out. The CoreMind team will be in touch shortly.</p><button className="text-link text-link--dark" type="button" onClick={() => setFormStatus('idle')}>Send another note <ArrowRight size={16} /></button></div> : <form onSubmit={handleSubmit}><div className="form-row"><label><span>Your name</span><input type="text" name="name" placeholder="Aarav Mehta" required /></label><label><span>Work email</span><input type="email" name="email" placeholder="you@company.com" required /></label></div><label><span>What can we help with?</span><select name="interest" defaultValue=""><option value="" disabled>Select an area</option><option value="product">A new AI product</option><option value="automation">Smarter automation</option><option value="strategy">AI strategy and advisory</option><option value="other">Something else</option></select></label><label><span>Tell us a little more</span><textarea name="message" placeholder="A sentence or two about the opportunity..." rows={4} required /></label><button className="button button--primary button--full" type="submit">Send your note <ArrowUpRight size={17} /></button><p className="form-note">No hard sell. Just a thoughtful first conversation.</p></form>}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad section-pad--tint">
          <div className="container faq-grid"><div><div className="eyebrow"><span className="eyebrow__line" /> Good to know</div><h2>Questions,<br /><em>answered.</em></h2><p>Still curious? Our first conversation is always a good place to start.</p><a className="text-link text-link--dark" href="#contact">Ask us anything <ArrowUpRight size={16} /></a></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? 'faq-item--open' : ''}`} key={faq.question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{faq.question}</span><ChevronDown size={19} /></button>{openFaq === index && <p>{faq.answer}</p>}</div>)}</div></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer__top"><BrandMark compact /><div className="footer__tagline">Building the future of<br /><em>smarter business.</em></div><a className="button button--primary" href="#contact">Start a project <ArrowUpRight size={16} /></a></div>
        <div className="container footer__bottom"><span>© 2026 CoreMind AI Engineering</span><span>Intelligent software · AI automation · Smarter solutions</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </div>
  );
}

export default App;
