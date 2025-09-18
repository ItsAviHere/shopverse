import { useState } from "react";
import api from "../../services/api";

function VerifyOtp() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const handleVerify = async () => {
    try {
      const res = await api.post("/auth/verify-otp", { phone, otp });
      alert(res.data);
    } catch (err) {
      alert("OTP verification failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded">
      <h2 className="text-xl font-bold mb-4">Verify OTP</h2>
      <input
        name="phone"
        placeholder="Phone"
        className="w-full mb-3 p-2 border rounded"
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        name="otp"
        placeholder="Enter OTP"
        className="w-full mb-3 p-2 border rounded"
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={handleVerify} className="bg-green-600 text-white px-4 py-2 rounded w-full">
        Verify OTP
      </button>
    </div>
  );
}

export default VerifyOtp;
