import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const productResponse = await fetch(
          'https://fakestoreapi.com/products'
        );

        if (!productResponse.ok) {
          throw new Error('Failed to load products');
        }

        const productData = await productResponse.json();
        setProducts(productData);

        const categoryResponse = await fetch(
          'https://fakestoreapi.com/products/categories'
        );

        if (categoryResponse.ok) {
          const categoryData = await categoryResponse.json();
          setCategories(categoryData);
        }
      } catch (err) {
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  let filteredProducts = products.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'all' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === 'low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === 'high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (loading) {
    return <h2 className="message">Loading Products...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <main className="home">

      {/* HERO BANNER */}
      <section className="hero">

        <div className="hero-content">
          <span className="hero-label">
            THE NEW COLLECTION
          </span>

          <h1>
            Style That
            <br />
            Speaks For You.
          </h1>

          <p>
            Discover timeless fashion, everyday essentials
            and products you'll love.
          </p>

          <a href="#shop" className="shop-button">
            EXPLORE COLLECTION →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1616612999746-82869e8c342a?auto=format&fit=crop&w=1000&q=85"
            alt="Fashion model wearing a stylish outfit"
          />
        </div>

      </section>

      {/* CATEGORY SECTION */}
      <section className="category-section">

        <p className="section-label">
          EXPLORE OUR COLLECTION
        </p>

        <h2>Shop By Category</h2>

        <div className="category-list">

          <button
            className={
              category === 'all'
                ? 'category-btn active'
                : 'category-btn'
            }
            onClick={() => setCategory('all')}
          >
            All Products
          </button>

          {categories.map(cat => (
            <button
              key={cat}
              className={
                category === cat
                  ? 'category-btn active'
                  : 'category-btn'
              }
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}

        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="shop-section" id="shop">

        <div className="shop-heading">

          <div>
            <p className="section-label">
              HANDPICKED FOR YOU
            </p>

            <h2>Our Products</h2>

            <p className="product-count">
              Showing {filteredProducts.length} products
            </p>
          </div>

          <div className="filters">

            <input
              type="text"
              placeholder="⌕ Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="">Sort By</option>
              <option value="low">
                Price: Low to High
              </option>
              <option value="high">
                Price: High to Low
              </option>
            </select>

          </div>
        </div>

        <div className="product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))

          ) : (

            <h2 className="message">
              No products found!
            </h2>

          )}

        </div>

      </section>

      {/* BOTTOM BANNER */}
      <section className="bottom-banner">

        <p>GOOD STYLE. GREAT CHOICES.</p>

        <h2>Make Every Day Stylish.</h2>

        <a href="#shop">SHOP NOW →</a>

      </section>

      {/* FOOTER */}
      <footer className="store-footer">

        <h2>MY STORE.</h2>

        <p>
          Discover your style. Shop with confidence.
        </p>

        <small>
          © 2026 MyStore. All rights reserved.
        </small>

      </footer>

    </main>
  );
}

export default Home;