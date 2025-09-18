 import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [categories, setCategories] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    sku: "",
    price: "",
    discountPrice: "",
    quantity: "",
    mainImageUrl: "",
    additionalImageUrls: "",
    isAvailable: true,
    isFeatured: false,
    isTrending: false,
    categoryId: "",
  });

  const inputClass =
    "w-full h-12 px-4 py-2 rounded-md bg-gray-800 text-white placeholder-white outline-none border border-gray-600 hover:border-purple-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition duration-200";

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => {
        setCategories(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        toast.error("Failed to fetch categories");
        setCategories([]);
      });

    if (isEditMode) {
      api
        .get(`/products/${id}`)
        .then((res) => {
          const { category, ...rest } = res.data;
          setProduct({ ...rest, categoryId: category?.id || "" });
        })
        .catch(() => toast.error("Product not found"));
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product.categoryId) return toast.error("Please select a category");

    try {
      if (isEditMode) {
        await api.put(`/products/${id}`, product);
        toast.success("Product updated successfully");
      } else {
        await api.post(
          `/products/create?categoryId=${product.categoryId}`,
          product
        );
        toast.success("Product created successfully");
      }
      navigate("/admin/products");
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-10 text-white">
      <h2 className="text-3xl font-bold text-center mb-8 text-purple-400">
        {isEditMode ? "✏️ Edit Product" : "➕ Add New Product"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-900 p-8 rounded-xl shadow-lg"
      >
        <input
          name="name"
          value={product.name}
          onChange={handleChange}
          placeholder="Product Name"
          required
          className={inputClass}
        />

        <input
          name="brand"
          value={product.brand}
          onChange={handleChange}
          placeholder="Brand (e.g. Apple, Nike)"
          className={inputClass}
        />

        <input
          name="sku"
          value={product.sku}
          onChange={handleChange}
          placeholder="SKU Code (e.g. SKU123)"
          className={inputClass}
        />

        <input
          name="price"
          type="number"
          value={product.price}
          onChange={handleChange}
          placeholder="Original Price (₹)"
          className={inputClass}
        />

        <input
          name="discountPrice"
          type="number"
          value={product.discountPrice}
          onChange={handleChange}
          placeholder="Discount Price (₹)"
          className={inputClass}
        />

        <input
          name="quantity"
          type="number"
          value={product.quantity}
          onChange={handleChange}
          placeholder="Quantity in Stock"
          className={inputClass}
        />

        <input
          name="mainImageUrl"
          value={product.mainImageUrl}
          onChange={handleChange}
          placeholder="Main Image URL"
          className={`${inputClass} col-span-1 md:col-span-2`}
        />

        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Product Description..."
          rows={3}
          className={`${inputClass} col-span-1 md:col-span-2 h-28 resize-none`}
        />

        <input
          name="additionalImageUrls"
          value={product.additionalImageUrls}
          onChange={handleChange}
          placeholder="Additional Image URLs (comma-separated)"
          className={`${inputClass} col-span-1 md:col-span-2`}
        />

        <select
          name="categoryId"
          value={product.categoryId}
          onChange={handleChange}
          required
          className={inputClass}
        >
          <option value="">-- Select Category --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isAvailable"
            checked={product.isAvailable}
            onChange={handleChange}
          />
          <label>Available</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isFeatured"
            checked={product.isFeatured}
            onChange={handleChange}
          />
          <label>Featured</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="isTrending"
            checked={product.isTrending}
            onChange={handleChange}
          />
          <label>Trending</label>
        </div>

        <button
          type="submit"
          className="col-span-1 md:col-span-2 mt-4 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-md font-semibold transition"
        >
          {isEditMode ? "Update Product" : "Create Product"}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
