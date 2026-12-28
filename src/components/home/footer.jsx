
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Shop<span>Sphere</span></h2>
          <p>
            Discover quality products, amazing deals and
            a better shopping experience with ShopSphere.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/products">Shop</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/cart">Shopping Cart</a>
        </div>

        <div className="footer-links">
          <h3>Customer Support</h3>
          <a href="/contact">Contact Us</a>
          <a href="/faq">FAQs</a>
          <a href="/shipping">Shipping Policy</a>
          <a href="/returns">Return Policy</a>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>Email: support@shopsphere.com</p>
          <p>Phone: +91 8004413781</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopSphere. All rights reserved.</p>
        <p>Designed with care for a better shopping experience.</p>
      </div>
    </footer>
  );
}

export default Footer;
