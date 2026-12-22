import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { addToCart } = useCart();

  useEffect(() => {

    async function fetchProduct() {

      try {

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error('Product not found');
        }

        const data = await response.json();

        setProduct(data);

      } catch (err) {

        setError('Unable to load product details.');

      } finally {

        setLoading(false);

      }

    }

    fetchProduct();

  }, [id]);

  if (loading) {
    return <h2 className="message">Loading product...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  if (!product) {
    return <h2 className="message">Product not found.</h2>;
  }

  return (

    <div className="details">

      <img
        src={product.image}
        alt={product.title}
      />

      <div className="details-info">

        <h1>{product.title}</h1>

        <h2>${product.price}</h2>

        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {product.rating.rate}
        </p>

        <p>
          <strong>Description:</strong>
          <br />
          {product.description}
        </p>

        <button onClick={() => addToCart(product)}>
          Add to Cart 🛒
        </button>

        <br />
        <br />

        <Link to="/">
          ← Continue Shopping
        </Link>

      </div>

    </div>

  );

}

export default ProductDetails;