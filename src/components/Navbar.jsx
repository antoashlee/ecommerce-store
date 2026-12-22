import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {

  const { cart } = useCart();

  const count = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        🛍️ MyStore
      </Link>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/cart">
          🛒 Cart ({count})
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;