
import './Newsletter.css';

function Newsletter() {
  return (
    <section className="newsletter-section">
      <div className="newsletter-content">
        <span className="newsletter-tag">STAY IN THE LOOP</span>

        <h2>Get Exclusive Offers & Updates</h2>

        <p>
          Subscribe to our newsletter and be the first to know
          about new arrivals, special offers and exciting deals.
        </p>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
            aria-label="Email address"
            required
          />

          <button type="submit">Subscribe</button>
        </form>

        <small>We respect your privacy. Unsubscribe anytime.</small>
      </div>
    </section>
  );
}

export default Newsletter;
