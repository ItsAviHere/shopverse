 import React, { useState } from 'react';
import api from "../../services/api";
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { FaPhoneAlt, FaLock } from "react-icons/fa";
import 'react-toastify/dist/ReactToastify.css';

const ResetPasswordPage = () => {
  const [form, setForm] = useState({ phone: '', newPassword: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/reset-password', form);
      if (res.data === 'Password reset successful') {
        toast.success("✅ Password reset successfully!", {
          position: "top-center",
          autoClose: 2000,
        });
        setTimeout(() => navigate('/login'), 2500);
      } else {
        toast.error("❌ Reset failed. Try again.", {
          position: "top-center"
        });
      }
    } catch (err) {
      toast.error("❌ Something went wrong!", {
        position: "top-center"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4 py-10">
      <form
        onSubmit={handleReset}
        className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/20 p-6 sm:p-8 rounded-3xl shadow-2xl"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-white drop-shadow-md">
          🔐 Reset Your Password
        </h2>

        <div className="mb-4">
          <label className="flex items-center gap-2 text-white font-medium mb-1">
            <FaPhoneAlt /> Phone Number
          </label>
          <input
            type="text"
            name="phone"
            placeholder="Enter registered phone"
            value={form.phone}
            onChange={handleChange}
            maxLength={10}
            className="w-full px-4 py-2 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            required
          />
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2 text-white font-medium mb-1">
            <FaLock /> New Password
          </label>
          <input
            type="password"
            name="newPassword"
            placeholder="Enter new password"
            value={form.newPassword}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-xl font-semibold transition duration-200 shadow-lg ${
            loading
              ? 'bg-gray-400 cursor-not-allowed text-white'
              : 'bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-teal-400 hover:to-emerald-500 text-white'
          }`}
        >
          {loading ? "⏳ Resetting..." : "🔁 Reset Password"}
        </button>

        <p className="text-center text-sm mt-4 text-white/90">
          Remembered your password?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-emerald-200 font-semibold hover:underline cursor-pointer"
          >
            Login here
          </span>
        </p>

        <ToastContainer />
      </form>
    </div>
  );
};

export default ResetPasswordPage;
