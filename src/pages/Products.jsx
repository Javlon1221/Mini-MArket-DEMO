import React from 'react';
import { useGetProducts } from '../api/hooks/useProduct';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist } from '../redux/features/wishlist.slice';

const Products = () => {
  const { data: products, isLoading, isError } = useGetProducts();
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  if (isLoading) return <div className="text-center py-20">Loading...</div>;
  if (isError) return <div className="text-center py-20">Error loading products</div>;

  const handleWishlist = (product) => {
    if (!wishlistItems.some((item) => item.id === product.id)) {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product) => {
        const isInWishlist = wishlistItems.some((item) => item.id === product.id);

        return (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow flex flex-col transform transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <Link to={`/products/${product.id}`} className="mb-2">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain mb-2"
              />
              <h3 className="font-bold text-lg hover:text-blue-600 transition">{product.title}</h3>
            </Link>

            <p className="text-green-600 font-semibold mb-4">${product.price}</p>

            <button
              onClick={() => handleWishlist(product)}
              disabled={isInWishlist}
              className={`px-4 py-2 rounded transition ${
                isInWishlist
                  ? 'bg-gray-300 text-gray-700 cursor-not-allowed'
                  : 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700'
              }`}
            >
              {isInWishlist ? 'qo\'shilgan' : 'Sevimlilarga qo\'shish'}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default React.memo(Products);
