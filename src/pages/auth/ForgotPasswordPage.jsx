 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FaPhoneAlt } from "react-icons/fa";
import api from "../../services/api";
import "react-toastify/dist/ReactToastify.css";

const ForgotPasswordPage = () => {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);

  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (!validatePhone(phone)) {
      toast.error("📱 Enter a valid 10-digit phone number", {
        position: "top-center",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/forgot-password", { phone });

      if (res.data === "OTP sent to phone and email") {
        toast.success("✅ OTP sent successfully!", {
          position: "top-center",
        });
        setTimeout(() => navigate("/verify-otp"), 2000);
      } else {
        toast.error(res.data || "Failed to send OTP", {
          position: "top-center",
        });
      }
    } catch (err) {
      toast.error("❌ Something went wrong", {
        position: "top-center",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4 py-10">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-2xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-white/20">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-white drop-shadow-md">
          🔒 Forgot Password
        </h2>

        <form onSubmit={handleSendOtp} className="space-y-6">
          {/* Phone Input */}
          <div>
            <label className="flex items-center gap-2 text-white font-medium mb-1">
              <FaPhoneAlt /> Registered Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter 10-digit phone number"
              value={phone}
              maxLength={10}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2 bg-white/20 text-white placeholder-white/70 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-300"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-xl font-semibold transition duration-200 shadow-lg ${
              loading
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-teal-400 hover:to-emerald-500 text-white"
            }`}
          >
            {loading ? "⏳ Sending OTP..." : "📨 Send OTP"}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-white/90">
          You’ll receive an OTP on your registered phone and email.
        </p>

        <ToastContainer />
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
