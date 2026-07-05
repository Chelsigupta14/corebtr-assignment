import logoImage from './img/logo.webp';

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M14.2 8.1V6.7c0-.7.5-.9.9-.9h2.3V2.2L14.2 2c-3.5 0-4.3 2.1-4.3 4.3v1.8H7v3.8h2.9V22h4.3V11.9h2.9l.4-3.8h-3.3Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7.6 2h8.8C19.5 2 22 4.5 22 7.6v8.8c0 3.1-2.5 5.6-5.6 5.6H7.6C4.5 22 2 19.5 2 16.4V7.6C2 4.5 4.5 2 7.6 2Zm0 2C5.6 4 4 5.6 4 7.6v8.8c0 2 1.6 3.6 3.6 3.6h8.8c2 0 3.6-1.6 3.6-3.6V7.6c0-2-1.6-3.6-3.6-3.6H7.6Zm4.4 3.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 2a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2Zm4.9-2.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
    </svg>
  );
}

function Footer() {
  const columns = [
    ['Explore', ['Home', 'Blogs', 'Reviews', 'Gallery']],
    ['Study Resources', ['Workbooks & Notes', 'PYQs Book', 'CoreBTR Offline', 'CoreBTR Bootcamp']],
    ['Plans & Purchases', ['Solo Plans', 'Group Plans', 'Shipping & Delivery', 'Cancellation & Refund']],
    ['Support', ['Contact Us', 'FAQ', 'Device Policy']],
    ['Legal & Updates', ['Privacy Policy', 'Terms & Conditions', 'Fair Usage Policy', 'Newsletter']],
  ];

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logoImage} alt="CoreBTR" />
            </div>
            <div className="socials">
              <a href="https://www.facebook.com/corebtr" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://www.instagram.com/corebtr/" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </div>
          </div>

          {columns.map(([title, items]) => (
            <div key={title}>
              <h4>{title}</h4>
              <ul>
                {items.map((item) => (
                  <li key={item}><a href="#home">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="copyright">© 2026 CoreBTR. All rights reserved. | Designed &amp; Managed by Believers Destination Pvt Ltd</div>
      </div>
    </footer>
  );
}

export default Footer;
