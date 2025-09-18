 import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTachometerAlt,
  FaUsers,
  FaBoxOpen,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../features/cart/userSlice";

const AdminSidebar = ({ isOpen, toggleSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.currentUser);

  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menuItems = [
    {
      label: "Dashboard",
      icon: <FaTachometerAlt size={20} className="text-cyan-400" />,
      path: "/admin",
    },
    {
      label: "Users",
      icon: <FaUsers size={20} className="text-pink-400" />,
      path: "/admin/users",
    },
    {
      label: "Products",
      icon: <FaBoxOpen size={20} className="text-yellow-400" />,
      path: "/admin/product/create",
    },
    {
      label: "Analytics",
      icon: <FaChartPie size={20} className="text-purple-400" />,
      path: "/admin/analytics",
    },
    {
      label: "Settings",
      icon: <FaCog size={20} className="text-orange-400" />,
      path: "/admin/settings",
    },
  ];

  const getAvatarUrl = () => {
    if (user?.profilePicUrl) {
      return user.profilePicUrl.startsWith("http")
        ? user.profilePicUrl
        : `http://localhost:8081${user.profilePicUrl}`;
    }
    return `https://ui-avatars.com/api/?name=${user?.fullName || user?.username}`;
  };

  return (
    <div
      className={`h-screen bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white shadow-xl transition-all duration-300 flex flex-col ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        <h2 className={`text-xl font-bold tracking-wide ${!isOpen && "hidden"}`}>
          AdminPanel
        </h2>
        <button onClick={toggleSidebar} className="text-white text-xl">
          <FaBars />
        </button>
      </div>

      
      {user && (
        <div className="flex flex-col items-center p-4 border-b border-white/10">
          <img
            src={getAvatarUrl()}
            alt="Profile"
            className="w-14 h-14 rounded-full object-cover border-2 border-cyan-500 shadow-md"
          />
          {isOpen && (
            <p className="mt-2 font-semibold text-sm text-center text-white/90">
              {user.fullName || user.username}
            </p>
          )}
        </div>
      )}

      
      <nav className="flex-1 px-2 py-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.label}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white/10 text-white font-semibold shadow-inner"
                  : "hover:bg-white/10 hover:pl-5"
              }`
            }
          >
            {item.icon}
            {isOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

       
      <div className="p-4 border-t border-white/10">
        {user ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 w-full text-left text-sm font-semibold text-red-400 hover:text-white hover:bg-red-500/20 rounded-lg transition-all"
          >
            <FaSignOutAlt size={18} />
            {isOpen && <span>Logout</span>}
          </button>
        ) : (
          <NavLink
            to="/login"
            className="flex items-center gap-3 px-4 py-2 w-full text-left text-sm font-medium text-emerald-400 hover:text-white hover:bg-emerald-600/20 rounded-lg transition-all"
          >
            <FaSignOutAlt size={18} />
            {isOpen && <span>Login</span>}
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default AdminSidebar;
