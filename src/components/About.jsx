import './About.css';

const foundations = ['HTML', 'CSS', 'JavaScript', 'React.js'];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <header className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            About
          </span>
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="section-sub">My journey in web development</p>
        </header>

        <div className="bento about-grid">
          <div className="about-cell about-cell--journey" data-reveal>
            <article className="about-card about-journey glass">
              <div className="about-card-top">
                <span className="about-icon" aria-hidden="true">
                  <i className="fa-solid fa-seedling" />
                </span>
                <span className="about-index" aria-hidden="true">
                  01 / Journey
                </span>
              </div>

              <h3>My Journey</h3>
              <p>
                I&apos;m Kirthika, a B.Tech Information Technology student with a strong passion for
                Full Stack Development. I love turning ideas into interactive and user-friendly web
                experiences.
              </p>
              <p>
                I started my journey by learning HTML, CSS, JavaScript, and React.js, which built my
                foundation in web design and development. I&apos;m always excited to learn, build,
                and grow as a developer.
              </p>

              <span className="about-watermark" aria-hidden="true">
                <i className="fa-solid fa-code" />
              </span>
            </article>
          </div>

          <div className="about-side">
            <div className="about-cell" data-reveal style={{ '--reveal-delay': '110ms' }}>
              <article className="about-card about-education glass">
                <div className="about-card-top">
                  <span className="about-icon about-icon--teal" aria-hidden="true">
                    <i className="fa-solid fa-graduation-cap" />
                  </span>
                  <span className="about-tag">Education</span>
                </div>
                <h3>B.Tech Information Technology</h3>
                <p>A strong foundation in web design and development, with a passion for Full Stack Development.</p>
              </article>
            </div>

            <div className="about-cell" data-reveal style={{ '--reveal-delay': '190ms' }}>
              <article className="about-card about-foundation glass">
                <div className="about-card-top">
                  <span className="about-icon about-icon--amber" aria-hidden="true">
                    <i className="fa-solid fa-layer-group" />
                  </span>
                  <span className="about-tag">Foundation</span>
                </div>
                <h3>Where I started</h3>
                <p>My foundation in web design and development began with these core technologies.</p>
                <ul className="about-chips" aria-label="Foundational technologies">
                  {foundations.map((item) => (
                    <li key={item} className="tag about-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
