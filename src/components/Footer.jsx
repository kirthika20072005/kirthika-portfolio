import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true">
            K
          </span>
          <p className="footer-copy">© {year} Kirthika · Full Stack Developer</p>
        </div>

        <p className="footer-built">Built with React &amp; Vite</p>

        <a href="#home" className="footer-top">
          <span>Back to top</span>
          <i className="fa-solid fa-arrow-up" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
