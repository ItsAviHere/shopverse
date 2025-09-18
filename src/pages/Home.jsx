 import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const [featuredRes, trendingRes] = await Promise.all([
          api.get("/products/featured"),
          api.get("/products/trending"),
        ]);
        setFeatured(featuredRes.data);
        setTrending(trendingRes.data);
      } catch (err) {
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

   
  const SkeletonCard = () => (
    <div className="group relative bg-[#111827] rounded-2xl border border-gray-800 overflow-hidden flex flex-col animate-pulse">
      
      <div className="relative h-64 w-full bg-gray-700">
        <div className="absolute inset-0 bg-black/20" />
      </div>

       
      <div className="p-4 flex flex-col flex-grow space-y-2">
        <div className="h-5 w-3/4 bg-gray-600 rounded" /> 
        <div className="h-4 w-1/2 bg-gray-600 rounded" />  
        <div className="h-4 w-1/3 bg-gray-600 rounded" />  
        <div className="mt-3 h-6 w-1/3 bg-gray-500 rounded" />  
        <div className="mt-5 h-10 w-full bg-gray-600 rounded sm:hidden" />  
      </div>
    </div>
  );

 
  const SkeletonSectionHeader = () => (
    <div className="flex items-center justify-between p-6 rounded-xl shadow-lg bg-gray-800 animate-pulse mb-6">
      <div className="h-8 w-48 bg-gray-600 rounded" />  
      <div className="h-8 w-24 bg-gray-500 rounded" />  
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {error && (
        <div className="text-center text-red-600 font-medium">{error}</div>
      )}

       
      <section>
        {loading ? (
          <SkeletonSectionHeader />
        ) : (
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 mb-6 flex items-center justify-between shadow-lg">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              🔥 Trending Products
            </h2>
            <Link
              to="/productlist"
              className="text-sm font-medium text-orange-900 bg-white px-4 py-2 rounded-lg hover:bg-gray-100"
            >
              View All →
            </Link>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : trending.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

       
      {loading ? (
        <div className="h-1 w-full bg-gray-700 rounded-full my-6 animate-pulse" />
      ) : (
        <div className="border-t border-gray-200 my-6" />
      )}

       
      <section>
        {loading ? (
          <SkeletonSectionHeader />
        ) : (
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl p-6 mb-6 flex items-center justify-between shadow-lg">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              ⭐ Featured Products
            </h2>
            <Link
              to="/productlist"
              className="text-sm font-medium text-indigo-900 bg-white px-4 py-2 rounded-lg hover:bg-gray-100"
            >
              View All →
            </Link>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}

export default Home;
