import './Credentials.css';

const credentials = [
  {
    year: '2025',
    category: 'Achievement',
    title: '2ND PRIZE – Project Expo',
    description:
      'Achieved 2nd Prize in a Project Expo by showcasing a well-designed project with strong problem-solving and presentation skills.',
    image: '/project_expo.png',
    wide: true,
  },
  {
    year: '2025',
    category: 'Certification',
    title: 'Java Programming',
    description:
      'Completed the Java Programming Fundamentals course from Springboard, Infosys, gaining hands-on experience in core Java concepts.',
    image: '/java_programming.png',
    wide: false,
  },
  {
    year: '2024',
    category: 'Certification',
    title: 'Python fundamentals',
    description:
      'Completed the Python Programming course at Ethnotech, gaining practical knowledge of Python fundamentals and problem-solving techniques.',
    image: '/python_fundamentals.png',
    wide: false,
  },
  {
    year: '2023',
    category: 'Team Project',
    title: 'Customer Chatbot',
    description:
      'Worked in a team to develop a Customer Chatbot using Python, Pandas, and Scikit-learn. Focused on improving customer interaction.',
    image: '/customer_chatbot.png',
    wide: true,
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="section credentials">
      <div className="container">
        <header className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Credentials
          </span>
          <h2 className="section-title">
            Education &amp; <span className="text-gradient">Certifications</span>
          </h2>
          <p className="section-sub">My learning achievements</p>
        </header>

        <div className="bento credentials-grid">
          {credentials.map((item, index) => (
            <div
              key={`${item.year}-${item.title}`}
              className={`credential-cell${item.wide ? ' credential-cell--wide' : ''}`}
              data-reveal
              style={{ '--reveal-delay': `${(index % 2) * 110}ms` }}
            >
              <article className="credential-card glass">
                <div className="credential-media">
                  <img
                    src={item.image}
                    alt={`${item.title} illustration`}
                    loading="lazy"
                    decoding="async"
                    width="1024"
                    height="1024"
                  />
                  <span className="credential-shade" aria-hidden="true" />
                  <span className="credential-year">{item.year}</span>
                </div>

                <div className="credential-body">
                  <span className="credential-category">
                    <span className="credential-dot" aria-hidden="true" />
                    {item.category}
                  </span>
                  <h3 className="credential-title">{item.title}</h3>
                  <p className="credential-desc">{item.description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
