import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import type { Product } from '../../contexts/cart/CartContext';
import 'react-loading-skeleton/dist/skeleton.css';
import Skeleton from 'react-loading-skeleton';

const ProductDetail = () => {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);

      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      setProduct(data);

      setIsLoading(false);
    };

    fetchProduct();
  }, [id]);

  return (
    <div>
      {isLoading ? (
        <Skeleton baseColor="#ddd" count={2} />
      ) : (
        <>
          <h1>{product?.title}</h1>
          <h2>Price: {product?.price}</h2>
        </>
      )}
    </div>
  );
};

export default ProductDetail;
