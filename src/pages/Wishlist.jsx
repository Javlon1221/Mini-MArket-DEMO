import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromWishlist, clearWishlist } from '../redux/features/wishlist.slice';

const Wishlist = () => {
  const { items } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Sevimlilar ro'yxati</h2>
        <p>Hozirda sevimlilar ro'yxatingiz bo'sh</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Sevimlilar ro'yxati ({items.length})</h2>
        <button
          onClick={() => dispatch(clearWishlist())}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 active:bg-red-700 transition"
        >
          Ro'yxatni tozalash
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg p-4 shadow flex flex-col transform transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-contain mb-2"
            />
            <h3 className="font-bold text-lg mb-1">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.category}</p>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-xl font-bold">${item.price}</span>
              <button
                onClick={() => dispatch(removeFromWishlist(item.id))}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 active:bg-red-700 transition"
              >
                O'chirish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
