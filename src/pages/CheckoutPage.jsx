// src/pages/CheckoutPage.jsx
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const cart = useSelector(state => state.cart.cartItems);
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  const handleCheckout = () => {
    fetch("http://localhost:8080/api/orders/place", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ address, items: cart }),
    })
      .then(res => res.json())
      .then(data => {
        alert("Order Placed!");
        navigate("/order-summary/" + data.id);
      });
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <textarea
        rows={4}
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter shipping address"
        className="w-full p-2 border mb-4"
      />

      <button onClick={handleCheckout} className="bg-green-600 text-white px-4 py-2 rounded">
        Place Order
      </button>
    </div>
  );
}
export default CheckoutPage;
