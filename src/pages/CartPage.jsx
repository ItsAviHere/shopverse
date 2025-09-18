 import { useSelector, useDispatch } from 'react-redux';
import { clearCart, incrementQty, decrementQty } from '../features/cart/cartSlice';
import { FaShoppingCart, FaTrashAlt, FaPlus, FaMinus } from 'react-icons/fa';

function CartPage() {
  const { cartItems, totalAmount, totalQuantity } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen px-4 py-10 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-8 flex items-center gap-3">
          <FaShoppingCart className="text-purple-500 animate-bounce" />
          Your Cart
        </h2>

        {cartItems.length === 0 ? (
          <div className="text-center mt-20 text-lg text-gray-400">
            <p className="mb-2">🛒 Your cart is empty.</p>
            <p>Start shopping now and add some cool stuff!</p>
          </div>
        ) : (
          <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-gray-700 space-y-6">
            
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center gap-5 border-b border-gray-700 pb-5"
              >
                <img
                  src={item.mainImageUrl}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg shadow border border-gray-600"
                />

                <div className="flex-1 text-left">
                  <h3 className="text-xl font-bold text-white">{item.name}</h3>
                  <p className="text-sm text-gray-400">Brand: {item.brand}</p>
                  <p className="text-green-400 font-semibold mt-1">
                    ₹{item.discountPrice || item.price}
                  </p>
                </div>

                 
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => dispatch(decrementQty(item.id))}
                    className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition"
                  >
                    <FaMinus />
                  </button>
                  <span className="text-lg font-bold text-white w-6 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => dispatch(incrementQty(item.id))}
                    className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition"
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>
            ))}

             
            <div className="flex flex-col md:flex-row justify-between items-center pt-5">
              <div className="text-gray-300 space-y-1 text-center md:text-left mb-4 md:mb-0">
                <p>
                  Total Items:{' '}
                  <span className="font-semibold text-white">{totalQuantity}</span>
                </p>
                <p className="text-2xl font-bold text-green-400">
                  Total: ₹{totalAmount}
                </p>
              </div>

              <button
                onClick={() => dispatch(clearCart())}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 transition px-6 py-2 rounded-lg shadow text-white font-semibold"
              >
                <FaTrashAlt className="animate-pulse" />
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
