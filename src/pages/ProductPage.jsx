 import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
 
import api from '../services/api';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
 import { addToWishlist,removeFromWishlist,fetchWishlist } from '../features/cart/wishlistSlice';

function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wishlist?.items || []);

  const [product, setProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
         
        setProduct(res.data);
        console.log("📦 Product loaded:", res.data);
      } catch (err) {
        setError("Product not found or failed to load.");
        console.error("❌ Error loading product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  
   const handleWishlistToggle = async () => {
  if (!product) return;

  const inWishlist = wishlist.includes(product.id);
  try {
    if (inWishlist) {
      await dispatch(removeFromWishlist(product.id)).unwrap();
    } else {
      await dispatch(addToWishlist(product.id)).unwrap();
    }

     
    dispatch(fetchWishlist());
  } catch (err) {
    console.error("❌ Wishlist toggle failed:", err);
  }
};

  if (loading) return <p className="p-8 text-center text-lg text-gray-400">⏳ Loading product...</p>;
  if (error) return <p className="p-8 text-center text-red-500 font-semibold">{error}</p>;
  if (!product) return null;

  const inWishlist = wishlist.includes(product.id);

   
  let additionalImages = [];
  try {
    if (product.additionalImageUrls?.startsWith("[")) {
      additionalImages = JSON.parse(product.additionalImageUrls);
    } else if (typeof product.additionalImageUrls === "string") {
      additionalImages = product.additionalImageUrls.split(",").map((url) => url.trim());
    }
  } catch (e) {
    console.error("⚠️ Error parsing additionalImageUrls:", e);
  }

  const images = [product.mainImageUrl, ...additionalImages];

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 text-gray-200">
      <div className="grid md:grid-cols-2 gap-10 items-start">

         
        <div className="bg-gray-800 rounded-2xl shadow-xl p-6">
          <img
            src={images[currentIndex]}
            alt={`Product image ${currentIndex + 1}`}
            className="w-full h-96 object-cover rounded-xl border border-gray-700 transition duration-300"
          />
          <div className="flex justify-center mt-4 gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 w-3 rounded-full ${
                  currentIndex === index ? "bg-purple-500 scale-125" : "bg-gray-500"
                } transition-all duration-200`}
              ></button>
            ))}
          </div>
          <div className="flex justify-center mt-4 gap-3 overflow-x-auto">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`thumb-${index}`}
                onClick={() => setCurrentIndex(index)}
                className={`h-16 w-16 object-cover rounded-lg cursor-pointer border-2 ${
                  currentIndex === index ? "border-purple-500" : "border-transparent"
                } hover:border-purple-400 transition duration-300`}
              />
            ))}
          </div>
        </div>

        
        <div className="bg-gray-800 rounded-2xl shadow-xl p-8 space-y-5">
          <h1 className="text-4xl font-extrabold">{product.name}</h1>
          <p className="text-lg text-gray-400">
            by <span className="font-medium text-white">{product.brand}</span>
          </p>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-green-400">₹{product.discountPrice || product.price}</span>
            {product.discountPrice > 0 && (
              <span className="line-through text-gray-500 text-lg">₹{product.price}</span>
            )}
          </div>

          <p className="text-gray-300 leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => dispatch(addToCart(product))}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow hover:shadow-xl transition duration-300"
            >
              <FaShoppingCart /> Add to Cart
            </button>

            <button
              onClick={handleWishlistToggle}
              className={`flex items-center gap-2 px-6 py-3 border text-white font-semibold rounded-lg transition duration-300 ${
                inWishlist
                  ? "border-red-600 bg-red-600 hover:bg-red-700"
                  : "border-gray-600 hover:bg-gray-700"
              }`}
            >
              <FaHeart className={inWishlist ? "text-white" : "text-gray-400"} />
              {inWishlist ? "Wishlisted" : "Wishlist"}
            </button>
          </div>

          {product.quantity > 0 ? (
            <p className="text-green-500 font-medium">✔ In Stock</p>
          ) : (
            <p className="text-red-500 font-medium">✘ Out of Stock</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
