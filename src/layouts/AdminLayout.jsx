 import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <div className="flex bg-gray-950 text-white min-h-screen">
       
      <aside
        className={`transition-all duration-300 ${
          isSidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <AdminSidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </aside>

      
      <main className="flex-1 max-h-screen overflow-y-auto p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
