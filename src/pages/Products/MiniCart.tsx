import toast from 'react-hot-toast';
import { useCart } from '../../contexts/cart/useCart';
import { MdDelete } from 'react-icons/md';

const MiniCart = () => {
  const { cart, setCart } = useCart();

  const handleDeleteFromCart = (id: number | string, name: string) => {
    setCart((curr) => curr.filter((p) => p.id !== id));

    toast.error(`${name} removed from cart!`);
  };

  if (cart.length <= 0) return null;

  return (
    <div className="basis-48">
      <h2 className="font-bold text-lg mb-3">Checkout</h2>
      <ul className="flex flex-col gap-2 mb-3">
        {cart.map((product) => (
          <li key={product.id} className="flex items-center gap-2 text-sm">
            <img src={product.thumbnail} className="w-6" />
            <h4 className="flex-1">
              {product.title} - {product.price} x {product.quantity}
            </h4>
            <button
              aria-label="Delete"
              onClick={() => handleDeleteFromCart(product.id, product.title)}
              className="text-red-500 font-bold cursor-pointer"
            >
              <MdDelete />
            </button>
          </li>
        ))}
      </ul>
      <hr />
      <h3 className="font-bold text-lg mt-3">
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

export default MiniCart;
