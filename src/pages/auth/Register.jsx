 import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import {
  FaUser, FaEnvelope, FaPhone, FaLock, FaSignature
} from "react-icons/fa";
import 'react-toastify/dist/ReactToastify.css';
import api from "../../services/api";

function Register() {
  const [data, setData] = useState({
    username: "",
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!data.username) newErrors.username = "Username is required";
    if (!data.fullName) newErrors.fullName = "Full name is required";
    if (!data.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(data.email)) newErrors.email = "Invalid email";

    if (!data.phone) newErrors.phone = "Phone is required";
    else if (!/^[0-9]{10}$/.test(data.phone)) newErrors.phone = "Invalid phone";

    if (!data.password) newErrors.password = "Password is required";
    else if (data.password.length < 6) newErrors.password = "Min 6 characters";

    if (!data.confirmPassword) newErrors.confirmPassword = "Confirm your password";
    else if (data.password !== data.confirmPassword) newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleRegister = async () => {
    if (!validate()) return;
    try {
      const res = await api.post("/auth/register", data);
      toast.success("✅ Registered successfully!", { position: "top-center", autoClose: 2000 });
      setTimeout(() => navigate("/login"), 2500);
    } catch (err) {
      toast.error("❌ Registration failed!", { position: "top-center" });
    }
  };

  const inputClass = "w-full px-4 py-2 mt-1 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4 py-10">
      <div className="w-full max-w-5xl bg-white/5 backdrop-blur-2xl shadow-2xl rounded-3xl p-6 sm:p-8 md:p-10 border border-white/20">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-6 sm:mb-8 tracking-wide drop-shadow-md">
          📝 Create Your Account
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="flex items-center gap-2 text-white font-medium">
              <FaUser /> Username
            </label>
            <input name="username" className={inputClass} onChange={handleChange} />
            {errors.username && <p className="text-red-300 text-sm mt-1">{errors.username}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-white font-medium">
              <FaSignature /> Full Name
            </label>
            <input name="fullName" className={inputClass} onChange={handleChange} />
            {errors.fullName && <p className="text-red-300 text-sm mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-white font-medium">
              <FaEnvelope /> Email
            </label>
            <input type="email" name="email" className={inputClass} onChange={handleChange} />
            {errors.email && <p className="text-red-300 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-white font-medium">
              <FaPhone /> Phone
            </label>
            <input name="phone" className={inputClass} onChange={handleChange} />
            {errors.phone && <p className="text-red-300 text-sm mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-white font-medium">
              <FaLock /> Password
            </label>
            <input type="password" name="password" className={inputClass} onChange={handleChange} />
            {errors.password && <p className="text-red-300 text-sm mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="flex items-center gap-2 text-white font-medium">
              <FaLock /> Confirm Password
            </label>
            <input type="password" name="confirmPassword" className={inputClass} onChange={handleChange} />
            {errors.confirmPassword && <p className="text-red-300 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>
        </div>

        <button
          onClick={handleRegister}
          className="bg-gradient-to-r from-emerald-400 to-teal-500 text-white mt-6 sm:mt-8 px-4 py-2 w-full rounded-xl font-semibold hover:from-teal-400 hover:to-emerald-500 transition duration-200 shadow-lg"
        >
          🚀 Register
        </button>

        <p className="text-center text-sm mt-4 text-white/90">
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-200 font-semibold hover:underline">
            Login here
          </Link>
        </p>

        <ToastContainer />
      </div>
    </div>
  );
}

export default Register;
