 import React from 'react';
import {
  FaUsers,
  FaBoxOpen,
  FaShoppingCart,
  FaRupeeSign,
  FaChartLine,
} from 'react-icons/fa';

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">
      <h1 className="text-4xl font-bold mb-10 text-purple-400 animate-fade-in-down">
        ⚙️ Admin Dashboard
      </h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Card icon={<FaUsers />} title="Users" value="1,245" />
        <Card icon={<FaBoxOpen />} title="Products" value="312" />
        <Card icon={<FaShoppingCart />} title="Orders" value="98" />
        <Card icon={<FaRupeeSign />} title="Revenue" value="₹1.2L" />
      </div>

      {/* Analytics Chart Placeholder */}
      <div className="bg-gray-900/60 border border-gray-700 rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <FaChartLine className="text-green-400" />
            Analytics Overview
          </h2>
          <span className="text-sm text-gray-400">Last 30 Days</span>
        </div>

        {/* Chart placeholder (can replace with Chart.js or Recharts) */}
        <div className="h-64 bg-gray-800/50 border border-gray-600 rounded-lg flex items-center justify-center text-gray-500">
          📊 Analytics Chart Coming Soon...
        </div>
      </div>
    </div>
  );
}

function Card({ icon, title, value }) {
  return (
    <div className="bg-gray-800/70 backdrop-blur-md border border-gray-700 p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center gap-4 mb-3">
        <div className="text-2xl p-3 bg-purple-600/20 text-purple-400 rounded-full">
          {icon}
        </div>
        <h3 className="text-lg font-medium text-gray-300">{title}</h3>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}

export default AdminDashboard;
