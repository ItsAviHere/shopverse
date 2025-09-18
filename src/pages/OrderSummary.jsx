 
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function OrderSummary() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/orders/${id}`, {
      credentials: "include",
    })
      .then(res => res.json())
      .then(setOrder);
  }, [id]);

  if (!order) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl font-bold">Order Summary</h2>
      <p className="text-gray-700">Order ID: {order.id}</p>
      <p>Shipping Address: {order.address}</p>

      <ul className="mt-4 space-y-2">
        {order.items.map((item, i) => (
          <li key={i} className="border p-2">
            {item.name} x {item.quantity} = ₹{item.price * item.quantity}
          </li>
        ))}
      </ul>

      <p className="mt-4 font-bold">
        Total: ₹
        {order.items.reduce((total, item) => total + item.price * item.quantity, 0)}
      </p>
    </div>
  );
}
export default OrderSummary;
