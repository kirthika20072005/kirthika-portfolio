import './Contact.css';

const socials = [
  {
    href: 'https://github.com/kirthika20072005',
    icon: 'fa-brands fa-github',
    label: 'GitHub',
    color: '#ffffff',
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/kirthika-a-697898291/',
    icon: 'fa-brands fa-linkedin',
    label: 'LinkedIn',
    color: '#5aa9ff',
    external: true,
  },
  {
    href: 'mailto:kirthikaboomika000@gmail.com',
    icon: 'fa-solid fa-envelope',
    label: 'Email',
    color: '#b3a8ff',
    external: false,
  },
  {
    href: 'https://www.hackerrank.com/profile/kirthikaboomika1',
    icon: 'fa-brands fa-hackerrank',
    label: 'HackerRank',
    color: '#00ea64',
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <header className="section-head" data-reveal>
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Contact
          </span>
          <h2 className="section-title">
            Get In <span className="text-gradient">Touch</span>
          </h2>
        </header>

        <div className="contact-wrap" data-reveal style={{ '--reveal-delay': '120ms' }}>
          <article className="contact-panel glass">
            <span className="contact-aura contact-aura--violet" aria-hidden="true" />
            <span className="contact-aura contact-aura--teal" aria-hidden="true" />
            <span className="contact-aura contact-aura--rose" aria-hidden="true" />
            <span className="contact-ring" aria-hidden="true" />
            <span className="contact-dots" aria-hidden="true" />

            <div className="contact-content">
              <p className="contact-copy">
                I&apos;m always interested in new opportunities and collaborations. Feel free to
                reach out!
              </p>

              <a href="mailto:kirthikaboomika000@gmail.com" className="contact-mail">
                <span className="contact-mail-sheen" aria-hidden="true" />
                <span className="contact-mail-icon" aria-hidden="true">
                  <i className="fa-solid fa-envelope" />
                </span>
                <span className="contact-mail-text">
                  <span className="contact-mail-label">Email me at</span>
                  <span className="contact-mail-address">
                    kirthikaboomika000@<wbr />
                    gmail.com
                  </span>
                </span>
                <span className="contact-mail-arrow" aria-hidden="true">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </a>

              <div className="contact-socials">
                <span className="contact-socials-label">Find me online</span>
                <ul className="contact-social-list">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        className="contact-social"
                        style={{ '--brand': social.color }}
                        target={social.external ? '_blank' : undefined}
                        rel={social.external ? 'noopener noreferrer' : undefined}
                      >
                        <i className={social.icon} aria-hidden="true" />
                        <span>{social.label}</span>
                        {social.external && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
