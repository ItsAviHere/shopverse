 import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWishlist, removeFromWishlist } from "../features/cart/wishlistSlice";
import api from "../services/api";

const WishlistPage = () => {
  const dispatch = useDispatch();
  const { items: wishlistIds, loading } = useSelector((state) => state.wishlist);
  const [products, setProducts] = useState([]);

 
  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const responses = await Promise.all(
          wishlistIds.map((id) => api.get(`/products/${id}`))
        );
        setProducts(responses.map((res) => res.data));
      } catch (error) {
        console.error("❌ Failed to fetch product details:", error);
      }
    };

    if (wishlistIds.length > 0) fetchProductDetails();
    else setProducts([]);
  }, [wishlistIds]);

   
  const handleRemove = async (productId) => {
    try {
      await dispatch(removeFromWishlist(productId)).unwrap();
    } catch (err) {
      console.error("❌ Failed to remove from wishlist:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-800 text-white py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-purple-400 text-center">❤️ Your Wishlist</h1>

        {loading ? (
          <p className="text-center text-gray-400">Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-400">Your wishlist is empty.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-gray-900 border border-gray-700 rounded-xl p-4 shadow-lg flex flex-col hover:shadow-purple-800 transition"
              >
                <img
                  src={
                    product.mainImageUrl ||
                    product.imageUrl ||
                    product.image ||
                    "https://via.placeholder.com/300x200?text=No+Image"
                  }
                  alt={product.name || "Product"}
                  className="w-full h-48 object-cover rounded-md mb-4 border border-gray-700"
                />
                <h2 className="text-xl font-semibold mb-1 truncate">{product.name}</h2>
                <p className="text-purple-300 mb-4">
                  ₹{product.discountPrice || product.price}
                  {product.discountPrice && product.price && (
                    <span className="text-gray-500 line-through text-sm ml-2">₹{product.price}</span>
                  )}
                </p>
                <button
                  onClick={() => handleRemove(product.id)}
                  className="mt-auto bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
                >
                  ❌ Remove from Wishlist
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
