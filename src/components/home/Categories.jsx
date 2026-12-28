
import './Categories.css';

const categories = [
  {
    id: 1,
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500',
  },
  {
    id: 2,
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500',
  },
  {
    id: 3,
    name: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500',
  },
  {
    id: 4,
    name: 'Beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500',
  },
  {
    id: 5,
    name: 'Sports',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500',
  },
  {
    id: 6,
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500',
  },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <div>
          <span className="section-subtitle">
            EXPLORE OUR STORE
          </span>
          <h2>Shop by Category</h2>
        </div>

        <p>Find exactly what you're looking for.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <a
            href="/products"
            className="category-card"
            key={category.id}
          >
            <img src={category.image} alt={category.name} />

            <div className="category-overlay">
              <h3>{category.name}</h3>
              <span>Explore →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;
