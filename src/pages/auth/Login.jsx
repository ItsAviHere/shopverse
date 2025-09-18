 import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { FaUser, FaLock } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../features/cart/userSlice";
import "react-toastify/dist/ReactToastify.css";
import api from "../../services/api";

function Login() {
  const [data, setData] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (!data.username || !data.password) {
      toast.error("Username & Password required", { position: "top-center" });
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/login", data);
      const user = res.data.user;
      console.log(user);
      
      const rawRole = user?.role || "";
      const role = rawRole.replace("ROLE_", "");

      if (res.data.message === "Login successful") {
        dispatch(loginSuccess(user));
        localStorage.setItem("user", JSON.stringify(user));

        toast.success("✅ Logged in successfully!", {
          position: "top-center",
          autoClose: 1500,
        });

        
        setTimeout(() => {
          if (role === "ADMIN") {
            navigate("/admin");  
          } else if (role === "USER") {
            navigate("/");  
          } else {
            toast.error("❌ Unknown Role: " + rawRole, {
              position: "top-center",
            });
          }
        }, 1800);
      } else {
        toast.error("❌ Login failed. Try again.", {
          position: "top-center",
        });
      }
    } catch (err) {
      toast.error("❌ Login failed. Check credentials!", {
        position: "top-center",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/20 transition-all duration-300">
        <h2 className="text-3xl font-bold text-center text-white mb-6 tracking-wide drop-shadow-md">
          🔐 Secure Login
        </h2>

        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-white/90 font-medium">
              <FaUser className="text-white/90" /> Username / Email / Phone
            </label>
            <input
              type="text"
              name="username"
              className="w-full px-4 py-2 mt-1 rounded-xl bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition duration-200"
              placeholder="Enter your username"
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-white/90 font-medium">
              <FaLock className="text-white/90" /> Password
            </label>
            <input
              type="password"
              name="password"
              className="w-full px-4 py-2 mt-1 rounded-xl bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition duration-200"
              placeholder="Enter your password"
              onChange={handleChange}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={loading}
            className="bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-4 py-2 rounded-xl w-full font-semibold hover:from-teal-400 hover:to-emerald-500 transition duration-200 shadow-lg"
          >
            {loading ? "Logging in..." : "🚀 Login"}
          </button>

          <div className="flex justify-between text-sm mt-2 text-white/80">
            <Link
              to="/forgot-password"
              className="hover:underline text-emerald-200 font-medium"
            >
              Forgot Password?
            </Link>
            <Link
              to="/register"
              className="hover:underline text-emerald-200 font-medium"
            >
              Create Account
            </Link>
          </div>
        </div>

        <ToastContainer
          position="top-center"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
          style={{ top: "0px", zIndex: 9999 }}
        />
      </div>
    </div>
  );
}

export default Login;
