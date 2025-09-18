 import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-white">
 
      <Navbar />

       
      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 sm:py-8 md:py-12 w-full">
        <Outlet />
      </main>

       
      <Footer />
    </div>
  );
};

export default UserLayout;
