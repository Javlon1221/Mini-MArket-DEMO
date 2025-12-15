import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useOneProduct } from '../api/hooks/useProduct';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist } from '../redux/features/wishlist.slice';

const DetailPage = () => {
    const { id } = useParams();
    const { data: product, isLoading, isError } = useOneProduct(id);
    const dispatch = useDispatch();
    const wishlistItems = useSelector((state) => state.wishlist.items);

    if (isLoading) return <div className="text-center py-20">Loading...</div>;
    if (isError || !product) return <div className="text-center py-20">Error loading product</div>;

    const isInWishlist = wishlistItems.some(item => item.id === product.id);

    const handleWishlist = () => {
        if (!isInWishlist) {
            dispatch(addToWishlist(product));
        }
    };

    return (
        <div className="container mx-auto p-6">
            <Link to="/products" className="text-blue-500 hover:underline mb-4 inline-block">
                &larr; Back to Products
            </Link>

            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2 flex justify-center">
                    <img src={product.image} alt={product.title} className="object-contain h-96" />
                </div>

                <div className="md:w-1/2 flex flex-col justify-between">
                    <div>
                        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
                        <p className="mb-4 text-gray-700">{product.description}</p>
                        <p className="text-2xl font-semibold text-green-600 mb-4">${product.price}</p>
                    </div>

                    <div className="flex gap-4">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                            Add to Cart
                        </button>
                        <button
                            onClick={handleWishlist}
                            className={`px-4 py-2 rounded transition ${
                                isInWishlist ? 'bg-gray-300 text-gray-700 cursor-not-allowed' : 'bg-red-500 text-white hover:bg-red-600'
                            }`}
                            disabled={isInWishlist}
                        >
                            {isInWishlist ? 'Added to Wishlist' : 'Add to Wishlist'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailPage;
