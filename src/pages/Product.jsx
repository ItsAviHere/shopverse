 import { useEffect, useState } from "react";
import { FiFilter, FiX, FiSearch, FiChevronDown, FiSliders, FiStar } from "react-icons/fi";
import { FaFire } from "react-icons/fa";

import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Product() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [categories, setCategories] = useState(["All"]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

   
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapse, setCollapse] = useState({
    search: true,
    category: true,
    price: true,
    sort: true,
  });

  
  const [tab, setTab] = useState("all");  
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [sortBy, setSortBy] = useState("default");  

   
  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);

        const [productsRes, categoriesRes] = await Promise.all([
          api.get("/products"),
          api.get("/categories"),
        ]);

        const allProducts = productsRes.data || [];
        const mergedProducts = allProducts.map(p => ({
          ...p,
          _isTrending: !!p.trending,
          _isFeatured: !!p.featured,
        }));

        setProducts(mergedProducts);
        setFiltered(mergedProducts);

        const catData = categoriesRes.data || [];
        const uniqueCats = catData.map(c => c.name);
        setCategories(["All", ...uniqueCats]);
      } catch (e) {
        console.error(e);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

   
  useEffect(() => {
    if (!products.length) return;

    let result = [...products];

    
    if (tab === "trending") result = result.filter(p => p._isTrending);
    else if (tab === "featured") result = result.filter(p => p._isFeatured);

     
    const query = search.trim().toLowerCase();
    if (query) {
      result = result.filter(
        p =>
          p.name?.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query)
      );
    }

     
    if (category !== "All") {
      result = result.filter(
        p => p.category?.name?.trim().toLowerCase() === category.trim().toLowerCase()
      );
    }

     
    result = result.filter(p => {
      const price = Number(p.price ?? 0);
      return price >= priceRange[0] && price <= priceRange[1];
    });

     
    if (sortBy === "low-high") result.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    else if (sortBy === "high-low") result.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));

    setFiltered(result);
  }, [products, tab, search, category, priceRange, sortBy]);

  const toggleCollapse = key => setCollapse(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
         
        <aside className="md:col-span-1 md:sticky md:top-24 h-max">
           
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl px-3 py-2"
          >
            <FiFilter className="text-lg" /> Filters
          </button>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 md:hidden">
              <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
              <div className="absolute left-0 top-0 h-full w-80 bg-slate-900/70 backdrop-blur-2xl border-r border-white/10 p-4 overflow-y-auto">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-lg font-semibold">Filters</h2>
                  <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-xl bg-white/5 border border-white/10">
                    <FiX />
                  </button>
                </div>
                <SidebarContent
                  collapse={collapse}
                  toggleCollapse={toggleCollapse}
                  search={search}
                  setSearch={setSearch}
                  categories={categories}
                  category={category}
                  setCategory={setCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                />
              </div>
            </div>
          )}

          
          <div className="hidden md:block rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-4 space-y-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
            <div className="flex items-center gap-2 text-slate-200">
              <FiSliders /> <h2 className="text-xl font-semibold">Filters</h2>
            </div>
            <SidebarContent
              collapse={collapse}
              toggleCollapse={toggleCollapse}
              search={search}
              setSearch={setSearch}
              categories={categories}
              category={category}
              setCategory={setCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </div>
        </aside>

        
        <main className="md:col-span-3 space-y-4">
           
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-3 md:p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex items-center gap-2">
              <TabPill label="All" active={tab === "all"} onClick={() => setTab("all")} />
              <TabPill icon={<FaFire />} label="Trending" active={tab === "trending"} onClick={() => setTab("trending")} />
              <TabPill icon={<FiStar />} label="Featured" active={tab === "featured"} onClick={() => setTab("featured")} />
            </div>

            <div className="relative w-full md:w-80">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">All Products</h1>

          {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-red-300">{error}</div>}

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-64 rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
                ))
              : filtered.length > 0
              ? filtered.map((p, i) => (
                  <div key={p.id || i} className="relative">
                    {(p._isTrending || p._isFeatured) && (
                      <div className="absolute z-10 left-2 top-2 flex gap-1">
                        {p._isTrending && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 backdrop-blur">
                            <FaFire /> Trending
                          </span>
                        )}
                        {p._isFeatured && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-yellow-500/20 text-yellow-200 border border-yellow-500/30 backdrop-blur">
                            <FiStar /> Featured
                          </span>
                        )}
                      </div>
                    )}
                    <ProductCard product={p} />
                  </div>
                ))
              : (
                <div className="col-span-full text-center text-slate-400">No products found</div>
              )}
          </div>
        </main>
      </div>
    </div>
  );
}

 
function SidebarContent({ collapse, toggleCollapse, search, setSearch, categories, category, setCategory, priceRange, setPriceRange, sortBy, setSortBy }) {
  return (
    <div className="space-y-3">
      <Section
        title="Search"
        open={collapse.search}
        onToggle={() => toggleCollapse("search")}
        content={
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>
        }
      />

      <Section
        title="Category"
        open={collapse.category}
        onToggle={() => toggleCollapse("category")}
        content={
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            {categories.map((c, i) => <option key={c + i} value={c} className="bg-slate-800 text-slate-200">{c}</option>)}
          </select>
        }
      />

      <Section
        title="Price Range"
        open={collapse.price}
        onToggle={() => toggleCollapse("price")}
        content={
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceRange[0]}
                onChange={e => setPriceRange([+e.target.value || 0, priceRange[1]])}
                className="w-1/2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 focus:outline-none"
              />
              <span className="text-slate-400">—</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], +e.target.value || 0])}
                className="w-1/2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 focus:outline-none"
              />
            </div>
            <div className="text-xs text-slate-400">Enter min & max price</div>
          </div>
        }
      />

      <Section
        title="Sort By"
        open={collapse.sort}
        onToggle={() => toggleCollapse("sort")}
        content={
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            <option value="default" className="bg-slate-800 text-slate-200" >Default</option>
            <option value="low-high" className="bg-slate-800 text-slate-200" >Price: Low to High</option>
            <option value="high-low" className="bg-slate-800 text-slate-200" >Price: High to Low</option>
          </select>
        }
      />
    </div>
  );
}

function Section({ title, open, onToggle, content }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5">
      <button onClick={onToggle} className="w-full flex items-center justify-between px-3 py-2">
        <span className="font-medium">{title}</span>
        <FiChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-3 pb-3">{content}</div>}
    </div>
  );
}

function TabPill({ label, icon, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur
        ${active
          ? "bg-indigo-500/20 border-indigo-400/40 text-indigo-200"
          : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
        }`}
    >
      {icon && icon}
      <span className="text-sm">{label}</span>
    </button>
  );
}

export default Product;
