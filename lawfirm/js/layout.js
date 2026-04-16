// ─── INJECT NAV ──────────────────────────────────────────
const NAV_HTML = `
<nav class="nav">
  <a href="index.html" class="nav__logo">Hartwell <span>&</span> Stone</a>
  <ul class="nav__links">
    <li><a href="index.html">Home</a></li>
    <li><a href="practice.html">Practice Areas</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="contact.html" class="nav__cta">Contact Us</a></li>
  </ul>
  <div class="nav__burger" id="burger">
    <span></span><span></span><span></span>
  </div>
</nav>
<div class="nav__mobile" id="mobileNav">
  <a href="index.html">Home</a>
  <a href="practice.html">Practice Areas</a>
  <a href="about.html">About</a>
  <a href="contact.html">Contact</a>
</div>
`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="footer-brand__logo">Hartwell <span>&</span> Stone</div>
        <p class="footer-brand__tagline">A boutique litigation firm specialising in complex commercial disputes and cross-border matters.</p>
      </div>
      <div class="footer-col">
        <h4>Practice</h4>
        <a href="practice.html">Commercial Litigation</a>
        <a href="practice.html">Corporate Investigations</a>
        <a href="practice.html">Asset Recovery</a>
        <a href="practice.html">Regulatory Defence</a>
      </div>
      <div class="footer-col">
        <h4>Firm</h4>
        <a href="about.html">About Us</a>
        <a href="about.html">Our Team</a>
        <a href="contact.html">Contact</a>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <a href="mailto:info@hartwellstone.law">info@hartwellstone.law</a>
        <a href="tel:+442071234567">+44 20 7123 4567</a>
        <a href="#">One St James's Square<br>London, EC2A 1HQ</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Hartwell & Stone LLP. All rights reserved.</p>
      <p>Regulated by the Solicitors Regulation Authority</p>
    </div>
  </div>
</footer>
`;

document.getElementById('nav-placeholder')?.insertAdjacentHTML('afterend', NAV_HTML);
document.getElementById('footer-placeholder')?.insertAdjacentHTML('beforebegin', FOOTER_HTML);
