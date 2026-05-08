import { useState, useEffect } from 'react';
import type { Product } from '../../contexts/cart/CartContext';
import { useCart } from '../../contexts/cart/useCart';
import { v4 as uuidv4 } from 'uuid';
import MiniCart from './MiniCart';
import toast from 'react-hot-toast';
import { MdOutlineAddShoppingCart } from 'react-icons/md';
import { Link } from 'react-router';

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { setCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);

      const res = await fetch('https://dummyjson.com/products');
      const data = await res.json();
      setProducts(data.products);

      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    setCart((curr) => {
      const existingItem = curr.find((p) => p.productId === product.id);

      if (existingItem) {
        return curr.map((p) =>
          p.productId === product.id
            ? { ...p, quantity: (p.quantity ?? 0) + 1 }
            : p,
        );
      } else {
        return [
          ...curr,
          {
            ...product,
            productId: Number(product.id),
            quantity: 1,
            id: uuidv4(),
          },
        ];
      }
    });

    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div className="flex gap-8">
      <div className="flex-1">
        <h1>Products</h1>
        {isLoading ? (
          <p>Fetching products... please wait.</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.map((product) => (
              <li key={product.id} className="border">
                <img src={product.thumbnail} className="w-full" />
                <div className="p-3">
                  <h3>
                    <Link to={`/products/${product.id}`} className="underline">
                      {product.title}
                    </Link>
                  </h3>
                  <p className="italic">Price: {product.price}</p>
                  <button
                    aria-label="Add to Cart"
                    onClick={() => handleAddToCart(product)}
                    className="mt-2 px-2 py-1 bg-yellow-500 hover:bg-yellow-800 font-bold transition-colors cursor-pointer rounded-md"
                  >
                    <MdOutlineAddShoppingCart />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <MiniCart />
    </div>
  );
};

export default ProductList;
