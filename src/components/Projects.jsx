import './Projects.css';

const projects = [
  {
    title: 'Sevai Hub',
    subtitle: 'Geo-Intelligent Local Service Discovery',
    description:
      'A Geo-Intelligent Local Service Discovery & Emergency Assistance Platform connecting users with nearby technicians using geospatial intelligence.',
    image: '/sevai_hub_new_cropped.png',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'PostGIS', 'Leaflet', 'OpenStreetMap'],
    github: null,
  },
  {
    title: 'Vita5',
    subtitle: 'Health & Lifestyle Monitoring',
    description:
      'A Health & Lifestyle Monitoring Web Application designed to track health metrics, lifestyle activities, and wellness goals.',
    image: '/vita5_cinematic.png',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Chart.js'],
    github: 'https://github.com/kirthika20072005/Vita5.git',
  },
  {
    title: 'Customer-chatbot',
    subtitle: 'AI Customer Assistant',
    description:
      'A Customer Chatbot built using Python, Pandas, and Scikit-learn to analyze customer queries and generate intelligent responses.',
    image: '/chatbot_cinematic.png',
    tech: ['pandas', 'python', 'Jupyter', 'scikit-learn'],
    github: 'https://github.com/kirthika20072005/Customer-chatbotNM',
  },
  {
    title: 'Smart Mentis',
    subtitle: 'AI-Powered Career Guidance System',
    description:
      'An AI-powered career guidance system designed to help students and working professionals choose the right career path based on their skills, interests, and knowledge. It generates personalized multiple-choice questions (MCQs) to assess skills and knowledge, analyses strengths and weaknesses, and provides suitable career recommendations.',
    features: [
      'AI-based career recommendations',
      'Personalized MCQ generation',
      'Skill and knowledge assessment',
      'Identifies strengths and weaknesses',
      'Suggests suitable career paths',
    ],
    // No screenshot or repository was supplied — render the drawn cover and skip the code link.
    coverIcon: 'fa-solid fa-brain',
    github: null,
  },
];

const wideProjects = new Set(['Sevai Hub', 'Smart Mentis']);

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <header className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Projects
          </span>
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-sub">Some of my recent work</p>
        </header>

        <div className="bento projects-grid">
          {projects.map((project, index) => {
            const hasImage = Boolean(project.image);
            const isWide = wideProjects.has(project.title);
            const hasFeatures = Boolean(project.features?.length);
            const hasTech = Boolean(project.tech?.length);

            return (
              <div
                key={project.title}
                className={`project-cell${isWide ? ' project-cell--wide' : ''}`}
                data-reveal
                style={{ '--reveal-delay': `${(index % 2) * 110}ms` }}
              >
                <article className="project-card glass">
                  <div
                    className={`project-media${hasImage ? '' : ' project-media--cover'}${
                      project.title === 'Sevai Hub' ? ' project-media--sevai' : ''
                    }`}
                  >
                    {hasImage ? (
                      <img
                        src={project.image}
                        alt={`${project.title} project artwork`}
                        loading="lazy"
                        decoding="async"
                        width="1024"
                        height="1024"
                      />
                    ) : (
                      <>
                        <span className="cover-grid" aria-hidden="true" />
                        <span className="cover-orb cover-orb--violet" aria-hidden="true" />
                        <span className="cover-orb cover-orb--teal" aria-hidden="true" />
                        <span className="cover-ring cover-ring--outer" aria-hidden="true" />
                        <span className="cover-ring cover-ring--inner" aria-hidden="true" />
                        <span className="cover-icon" aria-hidden="true">
                          <i className={project.coverIcon} />
                        </span>
                      </>
                    )}
                    <span className="project-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="project-body">
                    <span className="project-subtitle">{project.subtitle}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>

                    {hasFeatures && (
                      <ul className="project-features" aria-label={`${project.title} key features`}>
                        {project.features.map((feature) => (
                          <li key={feature}>
                            <i className="fa-solid fa-check" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {hasTech && (
                      <ul className="project-tech" aria-label={`${project.title} technologies`}>
                        {project.tech.map((tech) => (
                          <li key={tech} className="tag">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="project-footer">
                      {project.github ? (
                        <a
                          href={project.github}
                          className="project-action"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fa-brands fa-github" aria-hidden="true" />
                          <span>View Code</span>
                          <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                          <i className="fa-solid fa-arrow-right project-action-arrow" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="project-status">
                          <i className="fa-solid fa-lock" aria-hidden="true" />
                          <span>
                            Source not published
                            <span className="sr-only"> for {project.title}</span>
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
