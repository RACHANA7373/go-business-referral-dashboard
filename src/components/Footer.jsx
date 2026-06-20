import './Footer.css'

const Footer = () => (
  <footer className="footer" aria-label="Footer">
    <div className="footer-container">
      <h3 className="footer-logo">
        Go Business
      </h3>

      <nav className="footer-nav">
        <a href="/">About</a>
        <a href="/">Contact</a>
        <a href="/">Privacy</a>
        <a href="/">Terms</a>
      </nav>

      <p className="footer-copy">
        © 2024 Go Business, Inc.
      </p>
    </div>
  </footer>
)

export default Footer