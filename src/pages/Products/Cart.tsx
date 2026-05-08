import { useCart } from '../../contexts/cart/useCart';

const Cart = () => {
  const { cart } = useCart();

  return (
    <div>
      <h1>Cart</h1>
      {cart.length <= 0 ? (
        <p>There are no items in your cart.</p>
      ) : (
        <ul>
          {cart.map((product) => (
            <li key={product.id}>
              <h3>{product.title}</h3>
              <p>Quantity: {product.quantity}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
