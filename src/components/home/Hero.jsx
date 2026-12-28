
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <span className="hero-tag">
          NEW COLLECTION 2026
        </span>

        <h1>
          Discover Your
          <br />
          <span>Perfect Style</span>
        </h1>

        <p>
          Explore the latest trends, discover amazing products
          and enjoy a shopping experience made just for you.
        </p>

        <div className="hero-buttons">
          <a href="/products" className="hero-btn">
            Shop Now →
          </a>

          <a href="/products" className="hero-secondary-btn">
            Explore Collection
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h3>10K+</h3>
            <span>Happy Customers</span>
          </div>

          <div>
            <h3>5K+</h3>
            <span>Products</span>
          </div>
        </div>

      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
          alt="Modern fashion shopping collection"
        />
      </div>
    </section>
  );
}

export default Hero;
