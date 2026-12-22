import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {

  const {
    cart,
    removeFromCart,
    increase,
    decrease
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {

    return (

      <div className="message">

        <h1>Your Cart is Empty 🛒</h1>

        <p>Please add some products to your cart.</p>

        <Link to="/">
          Continue Shopping
        </Link>

      </div>

    );

  }

  return (

    <div className="cart-page">

      <h1>My Shopping Cart 🛒</h1>

      {cart.map(item => (

        <div className="cart-item" key={item.id}>

          <img
            src={item.image}
            alt={item.title}
          />

          <div>

            <h3>{item.title}</h3>

            <p>Price: ${item.price}</p>

            <p>
              Subtotal: ${(item.price * item.quantity).toFixed(2)}
            </p>

            <button onClick={() => decrease(item.id)}>
              -
            </button>

            <span> {item.quantity} </span>

            <button onClick={() => increase(item.id)}>
              +
            </button>

            <br />
            <br />

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>

          </div>

        </div>

      ))}

      <h2>
        Grand Total: ${total.toFixed(2)}
      </h2>

      <br />

      <Link to="/">
        Continue Shopping
      </Link>

    </div>

  );

}

export default Cart;