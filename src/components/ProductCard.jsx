 import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { FaShoppingCart, FaEye, FaHeart, FaStar } from "react-icons/fa";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  // Calculate discount percentage
  const discountPercent =
    product.price > 0 && product.discountPrice > 0
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  return (
    <div className="group relative bg-[#111827] text-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-800 overflow-hidden transition-all duration-500 flex flex-col">
      
      {/* 🔥 Discount Badge + New Ribbon */}
      {discountPercent > 0 && (
        <span className="absolute top-3 left-3 bg-red-600 text-xs font-bold px-2 py-1 rounded-md shadow-lg z-10">
          {discountPercent}% OFF
        </span>
      )}
      {product.isNew && (
        <span className="absolute top-3 right-3 bg-green-500 text-xs font-bold px-2 py-1 rounded-md shadow-lg z-10">
          NEW
        </span>
      )}

      {/* 🖼️ Product Image with Hover Overlay */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <img
          src={product.mainImageUrl}
          alt={product.name}
          className="h-full w-full object-cover transform group-hover:scale-110 transition-all duration-500"
        />

        {/* Overlay Icons */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition-opacity duration-500">
          <Link
            to={`/product/${product.id}`}
            className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 shadow-lg hover:scale-110 transition transform"
          >
            <FaEye size={18} className="text-white drop-shadow" />
          </Link>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg hover:scale-110 transition transform"
          >
            <FaShoppingCart size={18} className="text-white drop-shadow" />
          </button>
          <button className="p-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 shadow-lg hover:scale-110 transition transform">
            <FaHeart size={18} className="text-white drop-shadow" />
          </button>
        </div>
      </div>

      {/* 📝 Product Info */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold truncate group-hover:text-purple-400 transition">
          {product.name}
        </h3>
        <p className="text-sm text-gray-400">{product.brand}</p>

        {/* ⭐ Rating */}
        <div className="flex items-center mt-2 gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar
              key={i}
              size={14}
              className={i < (product.rating || 0) ? "text-yellow-400" : "text-gray-600"}
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">
            ({product.rating || 0})
          </span>
        </div>

        {/* 💰 Price Section */}
        <div className="mt-3 flex items-center gap-3">
          <span className="text-2xl font-extrabold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            ₹{product.discountPrice || product.price}
          </span>
          {product.discountPrice > 0 && (
            <span className="line-through text-gray-500 text-sm">
              ₹{product.price}
            </span>
          )}
        </div>

        {/* 📱 Buttons (Mobile) */}
        <div className="mt-5 flex items-center gap-3 sm:hidden">
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 py-2 rounded-lg flex items-center justify-center gap-2 hover:from-purple-700 hover:to-blue-800 transition font-medium"
          >
            <FaShoppingCart />
            Add to Cart
          </button>
          <Link
            to={`/product/${product.id}`}
            className="flex-1 bg-gray-800 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-700 transition font-medium"
          >
            <FaEye />
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
