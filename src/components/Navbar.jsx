 import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBoxOpen,
  FaTags,
  FaInfoCircle,
  FaPhoneAlt,
  FaShoppingCart,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaBars,
  FaTimes,
  FaSearch,
  FaUserCircle,
  FaUserCog,
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import {
  logoutUser,
  loginSuccess,
  fetchCurrentUser,
} from "../features/cart/userSlice";

const Navbar = ({ onSearch }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");
  const user = useSelector((state) => state.user.currentUser);
  const cartItems = useSelector((state) => state.cart.cartItems);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      dispatch(loginSuccess(JSON.parse(storedUser)));
      dispatch(fetchCurrentUser());
    }
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("user");
    setSidebarOpen(false);
  };

  const getAvatarUrl = () => {
    const url = user?.profilePicUrl;
    if (!url)
      return `https://ui-avatars.com/api/?name=${
        user?.fullName || user?.username
      }`;
    if (url.startsWith("http")) return url;
    return `http://localhost:8081${url}`;
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (onSearch) onSearch(value); // 🔹 Home ko query bhej do
  };

  const navLinks = [
    { label: "Home", path: "/", icon: <FaHome className="text-cyan-400" /> },
    {
      label: "Products",
      path: "/productlist",
      icon: <FaBoxOpen className="text-yellow-400" />,
    },
     
    {
      label: "About",
      path: "/about",
      icon: <FaInfoCircle className="text-pink-400" />,
    },
    {
      label: "Contact",
      path: "/contact",
      icon: <FaPhoneAlt className="text-orange-400" />,
    },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      
      <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          
          <Link to="/" className="text-2xl font-bold text-cyan-400">
            ShopVerse
          </Link>

           
          <div className="hidden md:flex items-center gap-4 flex-1 justify-center">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-base transition-all ${
                  isActive(item.path)
                    ? "bg-white/10 font-semibold ring-1 ring-white/20"
                    : "hover:bg-white/10 hover:pl-4"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          
          <div className="flex items-center gap-4">
             
            <div className="hidden lg:flex items-center border border-white/20 bg-white/10 rounded px-3 py-1.5">
              <FaSearch className="text-white/70" />
              <input
                type="text"
                value={query}
                onChange={handleSearch}
                placeholder="Search..."
                className="bg-transparent outline-none ml-2 text-white placeholder-white/60 w-44"
              />
            </div>

            
            <Link
              to="/cart"
              className="relative text-white text-2xl hover:text-cyan-300 transition"
            >
              <FaShoppingCart />
              {cartItems?.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 font-bold">
                  {cartItems.length}
                </span>
              )}
            </Link>

             
            {user ? (
              <div className="hidden md:flex items-center gap-3 max-w-[180px]">
                <Link to="/profile" className="flex items-center gap-2 truncate">
                  <img
                    src={getAvatarUrl()}
                    alt="Avatar"
                    className="w-9 h-9 rounded-full border-2 border-cyan-400 object-cover shadow"
                  />
                  <span
                    className="truncate font-medium"
                    title={user.fullName || user.username}
                  >
                    {user.fullName || user.username}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 text-sm font-semibold bg-red-600 hover:bg-red-700 rounded-full flex items-center gap-2"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-3 py-1.5 text-sm font-semibold bg-blue-600 hover:bg-blue-700 rounded-full flex items-center gap-2"
                >
                  <FaSignInAlt /> Login
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 text-sm font-semibold bg-green-600 hover:bg-green-700 rounded-full flex items-center gap-2"
                >
                  <FaUserPlus /> Register
                </Link>
              </div>
            )}

             
            <button
              className="md:hidden text-white text-3xl"
              onClick={() => setSidebarOpen(true)}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </nav>

      
      <div
        className={`fixed top-0 right-0 h-full w-72 z-50 bg-[#0f172a] text-white transform transition-transform duration-300 overflow-y-auto ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-cyan-400">Menu</h2>
          <button onClick={() => setSidebarOpen(false)}>
            <FaTimes className="text-2xl text-white" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          
          {user && (
            <div className="text-center">
              <img
                src={getAvatarUrl()}
                className="w-16 h-16 rounded-full mx-auto border-2 border-cyan-400 object-cover shadow"
                alt="User"
              />
              <p
                className="mt-2 font-semibold truncate max-w-[180px] mx-auto"
                title={user.fullName || user.username}
              >
                {user.fullName || user.username}
              </p>
            </div>
          )}

           
          <div className="flex items-center border border-white/20 bg-white/10 rounded px-3 py-1.5">
            <FaSearch className="text-white/70" />
            <input
              type="text"
              value={query}
              onChange={handleSearch}
              placeholder="Search..."
              className="bg-transparent outline-none ml-2 text-white placeholder-white/60 flex-1"
            />
          </div>

           
          <ul className="space-y-3">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded transition"
                >
                  {item.icon} {item.label}
                </Link>
              </li>
            ))}

            {user && (
              <>
                <li>
                  <Link
                    to="/profile"
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded"
                  >
                    <FaUserCircle className="text-cyan-400" /> Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile/settings"
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded"
                  >
                    <FaUserCog className="text-orange-400" /> Settings
                  </Link>
                </li>
              </>
            )}
          </ul>

           
          <div className="pt-4 border-t border-white/10">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 font-semibold flex items-center justify-center gap-2"
              >
                <FaSignOutAlt /> Logout
              </button>
            ) : (
              <div className="flex flex-col space-y-3">
                <Link
                  to="/login"
                  onClick={() => setSidebarOpen(false)}
                  className="w-full px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 font-semibold flex items-center justify-center gap-2"
                >
                  <FaSignInAlt /> Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setSidebarOpen(false)}
                  className="w-full px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 font-semibold flex items-center justify-center gap-2"
                >
                  <FaUserPlus /> Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

     
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
