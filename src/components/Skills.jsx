import './Skills.css';

const skills = [
  {
    name: 'HTML5',
    binomial: 'HyperText Markup Language',
    icon: 'fa-brands fa-html5',
    color: '#E34F26',
    large: true,
  },
  {
    name: 'CSS3',
    binomial: 'Cascading Style Sheets',
    icon: 'fa-brands fa-css3-alt',
    color: '#2f8fe0',
    large: true,
  },
  {
    name: 'React.js',
    binomial: 'Frontend Library',
    icon: 'fa-brands fa-react',
    color: '#61DAFB',
    large: true,
  },
  {
    name: 'Java',
    binomial: 'Backend Language',
    icon: 'fa-brands fa-java',
    color: '#ED8B00',
  },
  {
    name: 'Figma',
    binomial: 'UI/UX Design',
    icon: 'fa-brands fa-figma',
    color: '#F24E1E',
  },
  {
    name: 'Git & GitHub',
    binomial: 'Version Control',
    icon: 'fa-brands fa-github',
    color: '#ffffff',
  },
  {
    name: 'Canva',
    binomial: 'Graphic Design',
    icon: 'fa-solid fa-palette',
    color: '#00C4CC',
  },
];

function handleSpotlight(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  card.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <header className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Skills
          </span>
          <h2 className="section-title">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="section-sub">Technologies I work with</p>
        </header>

        <div className="bento skills-grid">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className={`skill-cell${skill.large ? ' skill-cell--large' : ''}`}
              data-reveal
              style={{ '--reveal-delay': `${index * 70}ms` }}
            >
              <article
                className="skill-card glass"
                style={{ '--brand': skill.color }}
                onMouseMove={handleSpotlight}
              >
                <span className="skill-sheen" aria-hidden="true" />
                <div className="skill-card-top">
                  <span className="skill-icon" aria-hidden="true">
                    <i className={skill.icon} />
                  </span>
                  <span className="skill-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="skill-card-body">
                  <h3>{skill.name}</h3>
                  <p>{skill.binomial}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
