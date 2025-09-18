 // Your existing imports...
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBoxOpen,
  FaTags,
  FaInfoCircle,
  FaPhoneAlt,
  FaShoppingCart,
  FaUserCircle,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaBars,
  FaTimes,
  FaSearch,
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
 import { logoutUser } from "../../features/cart/userSlice";
const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = useSelector((state) => state.user.currentUser);

  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("user");
    setSidebarOpen(false);
  };

  const navLinks = [
    { label: "Home", path: "/", icon: <FaHome /> },
    { label: "Products", path: "/products", icon: <FaBoxOpen /> },
    { label: "Offers", path: "/offers", icon: <FaTags /> },
    { label: "About", path: "/about", icon: <FaInfoCircle /> },
    { label: "Contact", path: "/contact", icon: <FaPhoneAlt /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
       
      <nav className="w-full z-50 backdrop-blur-lg bg-white/10 border-b border-white/20 bg-gradient-to-br from-[#4e54c8] to-[#8f94fb] text-white shadow-md px-4 py-3 flex items-center justify-between">
         
        <Link to="/" className="text-xl font-bold drop-shadow-md">
          ShopVerse
        </Link>

         
        <div className="hidden md:flex items-center gap-6 flex-1 ml-10">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-2 text-sm rounded-lg px-2 py-1 transition-all duration-200 ${
                isActive(item.path)
                  ? "bg-white/20 font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              {item.icon} {item.label}
            </Link>
          ))}

          
          <div className="ml-auto">
            <div className="flex items-center border border-white/30 bg-white/10 rounded px-2 py-1">
              <FaSearch className="text-white/70" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none ml-2 text-sm w-40 text-white placeholder-white/70"
              />
            </div>
          </div>

           
          <Link
            to="/cart"
            className="text-white/90 hover:text-white text-xl ml-4"
          >
            <FaShoppingCart />
          </Link>

           
          {user ? (
            <div className="flex items-center gap-2 ml-4">
              <img
                src={`https://ui-avatars.com/api/?name=${user.fullName || user.username}`}
                alt="Avatar"
                className="w-8 h-8 rounded-full border border-white/30"
              />
              <span className="text-sm">{user.fullName || user.username}</span>
              <button
                onClick={handleLogout}
                className="text-red-300 hover:text-red-100 text-xs"
              >
                <FaSignOutAlt /> Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 ml-4">
              <Link
                to="/login"
                className="flex items-center gap-1 text-sm text-blue-100 hover:text-white"
              >
                <FaSignInAlt /> Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1 text-sm text-green-100 hover:text-white"
              >
                <FaUserPlus /> Register
              </Link>
            </div>
          )}
        </div>

        
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars />
        </button>
      </nav>

      
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-gradient-to-br from-[#4e54c8] to-[#8f94fb] text-white backdrop-blur-2xl border-l border-white/20 z-50 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/20">
          <h2 className="text-lg font-bold drop-shadow">Menu</h2>
          <button onClick={() => setSidebarOpen(false)}>
            <FaTimes className="text-xl" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {user && (
            <div className="text-center">
              <img
                src={`https://ui-avatars.com/api/?name=${user.fullName || user.username}`}
                alt="User"
                className="w-16 h-16 rounded-full mx-auto border border-white/30"
              />
              <p className="mt-2 font-semibold text-sm drop-shadow">
                {user.fullName || user.username}
              </p>
            </div>
          )}

          <ul className="space-y-3">
            {navLinks.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  className="flex items-center gap-3 px-3 py-2 rounded hover:bg-white/10"
                  onClick={() => setSidebarOpen(false)}
                >
                  {item.icon} {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center border border-white/30 bg-white/10 rounded px-2 py-1 mt-4">
            <FaSearch className="text-white/70" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none ml-2 text-sm w-full text-white placeholder-white/70"
            />
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-2 text-white mt-4 hover:text-white/80"
            onClick={() => setSidebarOpen(false)}
          >
            <FaShoppingCart /> Cart
          </Link>

          <div className="pt-4 border-t border-white/20">
            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-200 hover:text-red-100"
              >
                <FaSignOutAlt /> Logout
              </button>
            ) : (
              <div className="flex flex-col space-y-2">
                <Link
                  to="/login"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2 text-blue-100 hover:text-white"
                >
                  <FaSignInAlt /> Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-2 text-green-100 hover:text-white"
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
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
