 
import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleQtyChange = (e) => {
    const newQty = parseInt(e.target.value);
    dispatch(updateQuantity({ id: item.id, quantity: newQty }));
  };

  return (
    <div className="border p-4 rounded mb-2 flex justify-between items-center">
      <div>
        <h4 className="font-bold">{item.name}</h4>
        <p>₹{item.price}</p>
      </div>
      <div className="flex gap-2 items-center">
        <input
          type="number"
          value={item.quantity}
          onChange={handleQtyChange}
          min="1"
          className="w-16 border px-2"
        />
        <button
          className="text-red-600"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
