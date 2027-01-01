import RevealText from './RevealText';
import profilePhoto from '../assets/profile.jpeg';
import './Hero.css';

const floatingChips = [
  {
    label: 'React.js',
    icon: 'fa-brands fa-react',
    className: 'chip--react',
    style: { '--dur': '6.4s', '--delay': '-0.4s' },
  },
  {
    label: 'Java',
    icon: 'fa-brands fa-java',
    className: 'chip--java',
    style: { '--dur': '7.2s', '--delay': '-1.8s' },
  },
  {
    label: 'Figma',
    icon: 'fa-brands fa-figma',
    className: 'chip--figma',
    style: { '--dur': '6.8s', '--delay': '-3s' },
  },
  {
    label: 'Git & GitHub',
    icon: 'fa-brands fa-github',
    className: 'chip--git',
    style: { '--dur': '7.6s', '--delay': '-2.2s' },
  },
];

const facts = [
  {
    icon: 'fa-solid fa-briefcase',
    label: 'Role',
    value: 'Full Stack Developer',
  },
  {
    icon: 'fa-solid fa-graduation-cap',
    label: 'Education',
    value: 'B.Tech Information Technology',
  },
  {
    icon: 'fa-solid fa-rocket',
    label: 'Currently',
    value: 'Learning modern development technologies',
  },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-grid">
          <div className="hero-cell hero-cell--intro" data-reveal>
            <article className="hero-intro glass">
              <span className="hero-ornament hero-ornament--orb" aria-hidden="true" />
              <span className="hero-ornament hero-ornament--ring" aria-hidden="true" />
              <span className="hero-ornament hero-ornament--dots" aria-hidden="true" />

              <span className="eyebrow hero-eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                <RevealText text="Hello, I'm" delay={60} step={45} />
              </span>

              <h1 className="hero-title">
                <span className="hero-name">
                  <RevealText text="Kirthika" mode="chars" delay={140} step={55} />
                </span>
                <span className="hero-role">
                  <RevealText text="Full Stack Developer" delay={520} step={80} />
                </span>
              </h1>

              <p className="hero-desc">
                <RevealText
                  text="Passionate about building robust web applications and continuously learning modern development technologies."
                  delay={700}
                  step={20}
                />
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn--primary">
                  View My Work
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </a>
                <a href="#contact" className="btn btn--ghost">
                  Get In Touch
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          <div className="hero-cell hero-cell--portrait" data-reveal style={{ '--reveal-delay': '160ms' }}>
            <article className="hero-portrait glass">
              <div className="portrait-frame">
                <img
                  src={profilePhoto}
                  alt="Kirthika, Full Stack Developer"
                  width="962"
                  height="1280"
                  fetchPriority="high"
                />
                <span className="portrait-shade" aria-hidden="true" />
              </div>

              <div className="portrait-caption">
                <strong>Kirthika</strong>
                <span>Full Stack Developer</span>
              </div>

              {floatingChips.map((chip) => (
                <span
                  key={chip.label}
                  className={`floating-chip ${chip.className}`}
                  style={chip.style}
                >
                  <i className={chip.icon} aria-hidden="true" />
                  <span>{chip.label}</span>
                </span>
              ))}

              <span className="float-shape float-shape--ring" aria-hidden="true" />
              <span className="float-shape float-shape--dot" aria-hidden="true" />
            </article>
          </div>

          <div className="hero-facts">
            {facts.map((fact, index) => (
              <div
                key={fact.label}
                className="fact-cell"
                data-reveal
                style={{ '--reveal-delay': `${220 + index * 90}ms` }}
              >
                <article className="fact-tile glass">
                  <span className="fact-icon" aria-hidden="true">
                    <i className={fact.icon} />
                  </span>
                  <span className="fact-copy">
                    <span className="fact-label">{fact.label}</span>
                    <span className="fact-value">{fact.value}</span>
                  </span>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-scroll" data-reveal style={{ '--reveal-delay': '520ms' }}>
          <a href="#about" className="scroll-cue" aria-label="Scroll to About Me">
            <span className="scroll-cue-text">Scroll to explore</span>
            <span className="scroll-cue-icon" aria-hidden="true">
              <i className="fa-solid fa-arrow-down" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
