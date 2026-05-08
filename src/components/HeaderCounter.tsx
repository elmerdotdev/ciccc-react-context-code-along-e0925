import { useCart } from '../contexts/cart/useCart';

const HeaderCounter = () => {
  const { cart } = useCart();

  return (
    <div>
      <h3>
        Cart Items: {cart.reduce((total, acc) => total + acc.quantity, 0)} /
        Total:{' '}
        {parseFloat(
          cart
            .reduce((total, acc) => total + acc.price * acc.quantity, 0)
            .toString(),
        ).toFixed(2)}
      </h3>
    </div>
  );
};

export default HeaderCounter;
