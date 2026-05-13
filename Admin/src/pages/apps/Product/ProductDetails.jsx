import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

/*
import axios from "axios";
*/

// ─────────────────────────────────────────────
// Rich Text Editor Placeholder (replace with actual editor)
// ─────────────────────────────────────────────
const SimpleTextEditor = ({ value, onChange, placeholder }) => (
  <textarea
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    rows={5}
    className="w-full px-4 py-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition resize-y"
  />
);

const ProductDetails = () => {
  // ─────────────────────────────────────────────
  // Dropdown Options (replace with API data)
  // ─────────────────────────────────────────────
  const categoryOptions = ["Electronics", "Furniture", "Clothing", "Decor"];
  const subCategoryOptions = ["Sofas", "Chairs", "Tables", "Beds"];
  const subSubCategoryOptions = ["Wooden", "Metal", "Fabric", "Leather"];

  // ─────────────────────────────────────────────
  // Form State
  // ─────────────────────────────────────────────
  const [categoryName, setCategoryName] = useState("");
  const [subCategoryName, setSubCategoryName] = useState("");
  const [subSubCategoryName, setSubSubCategoryName] = useState("");
  const [productName, setProductName] = useState("");
  const [productType, setProductType] = useState("");
  const [roomType, setRoomType] = useState("");
  const [designStyle, setDesignStyle] = useState("");

  const [cardImage, setCardImage] = useState(null);
  const [cardImagePreview, setCardImagePreview] = useState("");
  const [cardImageAlt, setCardImageAlt] = useState("");

  const [cardHoverImage, setCardHoverImage] = useState(null);
  const [cardHoverImagePreview, setCardHoverImagePreview] = useState("");
  const [cardHoverImageAlt, setCardHoverImageAlt] = useState("");

  const [productIdCode, setProductIdCode] = useState("");

  const [galleryImages, setGalleryImages] = useState([]); // [{file, preview}]
  const [galleryAlt, setGalleryAlt] = useState("");

  const [productDescription, setProductDescription] = useState("");
  const [productDetailsText, setProductDetailsText] = useState("");
  const [shippingReturns, setShippingReturns] = useState("");

  // ─────────────────────────────────────────────
  // List / Edit / Search State
  // ─────────────────────────────────────────────
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // ─────────────────────────────────────────────
  // Refs
  // ─────────────────────────────────────────────
  const cardImageRef = useRef(null);
  const cardHoverImageRef = useRef(null);
  const galleryRef = useRef(null);

  useEffect(() => {
    // fetchProducts();
  }, []);

  // ─────────────────────────────────────────────
  // Image Upload Handler
  // ─────────────────────────────────────────────
  const handleImageUpload = (e, setFile, setPreview) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be below 5MB");
      return;
    }
    setFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  // ─────────────────────────────────────────────
  // Gallery Upload Handler
  // ─────────────────────────────────────────────
  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    const valid = files.filter((f) => {
      if (!f.type.startsWith("image/")) {
        toast.error(`${f.name} is not an image`);
        return false;
      }
      if (f.size > 5 * 1024 * 1024) {
        toast.error(`${f.name} exceeds 5MB`);
        return false;
      }
      return true;
    });

    const readers = valid.map(
      (file) =>
        new Promise((res) => {
          const reader = new FileReader();
          reader.onload = (ev) => res({ file, preview: ev.target.result });
          reader.readAsDataURL(file);
        }),
    );

    Promise.all(readers).then((results) =>
      setGalleryImages((prev) => [...prev, ...results]),
    );
  };

  const removeGalleryImage = (index) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ─────────────────────────────────────────────
  // Reset
  // ─────────────────────────────────────────────
  const resetForm = () => {
    setCategoryName("");
    setSubCategoryName("");
    setSubSubCategoryName("");
    setProductName("");
    setProductType("");
    setRoomType("");
    setDesignStyle("");
    setCardImage(null);
    setCardImagePreview("");
    setCardImageAlt("");
    setCardHoverImage(null);
    setCardHoverImagePreview("");
    setCardHoverImageAlt("");
    setProductIdCode("");
    setGalleryImages([]);
    setGalleryAlt("");
    setProductDescription("");
    setProductDetailsText("");
    setShippingReturns("");
    setEditId(null);
    if (cardImageRef.current) cardImageRef.current.value = "";
    if (cardHoverImageRef.current) cardHoverImageRef.current.value = "";
    if (galleryRef.current) galleryRef.current.value = "";
  };

  // ─────────────────────────────────────────────
  // Submit
  // ─────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoryName) return toast.error("Category Name is required");
    if (!subCategoryName) return toast.error("Sub-Category Name is required");
    if (!subSubCategoryName)
      return toast.error("Sub Sub-Category Name is required");
    if (!productName.trim()) return toast.error("Product Name is required");
    if (!cardImagePreview) return toast.error("Card Image is required");
    if (!productIdCode.trim())
      return toast.error("Product ID/Code is required");

    try {
      setLoading(true);

      const productData = {
        id: editId || crypto.randomUUID(),
        categoryName,
        subCategoryName,
        subSubCategoryName,
        productName,
        productType,
        roomType,
        designStyle,
        cardImage: cardImagePreview,
        cardImageAlt,
        cardHoverImage: cardHoverImagePreview,
        cardHoverImageAlt,
        productIdCode,
        galleryImages: galleryImages.map((g) => g.preview),
        galleryAlt,
        productDescription,
        productDetailsText,
        shippingReturns,
      };

      if (editId) {
        setProducts((prev) =>
          prev.map((item) => (item.id === editId ? productData : item)),
        );
        toast.success("Product updated successfully");
      } else {
        setProducts((prev) => [...prev, productData]);
        toast.success("Product added successfully");
      }

      resetForm();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────────
  // Edit
  // ─────────────────────────────────────────────
  const handleEdit = (product) => {
    setEditId(product.id);
    setCategoryName(product.categoryName);
    setSubCategoryName(product.subCategoryName);
    setSubSubCategoryName(product.subSubCategoryName);
    setProductName(product.productName);
    setProductType(product.productType);
    setRoomType(product.roomType);
    setDesignStyle(product.designStyle);
    setCardImagePreview(product.cardImage);
    setCardImageAlt(product.cardImageAlt);
    setCardHoverImagePreview(product.cardHoverImage);
    setCardHoverImageAlt(product.cardHoverImageAlt);
    setProductIdCode(product.productIdCode);
    setGalleryImages(
      product.galleryImages.map((p) => ({ file: null, preview: p })),
    );
    setGalleryAlt(product.galleryAlt);
    setProductDescription(product.productDescription);
    setProductDetailsText(product.productDetailsText);
    setShippingReturns(product.shippingReturns);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.info("Edit mode enabled");
  };

  // ─────────────────────────────────────────────
  // Delete
  // ─────────────────────────────────────────────
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    setProducts((prev) => prev.filter((item) => item.id !== id));
    toast.success("Product deleted successfully");
  };

  // ─────────────────────────────────────────────
  // Filter
  // ─────────────────────────────────────────────
  const filteredProducts = products.filter((item) =>
    item.productName.toLowerCase().includes(search.toLowerCase()),
  );

  // ─────────────────────────────────────────────
  // Shared Classes
  // ─────────────────────────────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

  const selectCls =
    "w-full px-4 py-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition appearance-none cursor-pointer";

  const fileCls =
    "w-full text-sm text-gray-500 file:mr-3 file:mb-2 sm:file:mb-0 file:py-2.5 file:px-4 file:border-0 file:rounded-lg file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 border border-dashed border-gray-300 rounded-xl bg-gray-50 cursor-pointer";

  const labelCls = "block text-sm font-semibold text-gray-700 mb-2";

  const sectionCls =
    "bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 md:p-6 mb-6";

  const sectionTitleCls =
    "text-base font-bold text-gray-800 mb-5 pb-3 border-b border-gray-200 flex items-center gap-2";

  return (
    <div className="min-h-screen bg-gray-100 px-3 sm:px-4 md:px-6 py-4 sm:py-6">
      <div className="max-w-7xl mx-auto">
        {/* ── Form Card ── */}
        <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden mb-6">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
              Product Management
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Add, edit and delete products
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-4 sm:p-5 md:p-8">
            {/* ── Section 1: Category Info ── */}
            <div className={sectionCls}>
              <h2 className={sectionTitleCls}>
                <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                  1
                </span>
                Category Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {/* Category Name */}
                <div>
                  <label className={labelCls}>
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                      className={selectCls}
                    >
                      <option value="">Select Category</option>
                      {categoryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                   
                  </div>
                </div>

                {/* Sub-Category Name */}
                <div>
                  <label className={labelCls}>
                    Sub-Category Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={subCategoryName}
                      onChange={(e) => setSubCategoryName(e.target.value)}
                      className={selectCls}
                    >
                      <option value="">Select Sub-Category</option>
                      {subCategoryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                
                  </div>
                </div>

                {/* Sub Sub-Category Name */}
                <div>
                  <label className={labelCls}>
                    Sub Sub-Category Name{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={subSubCategoryName}
                      onChange={(e) => setSubSubCategoryName(e.target.value)}
                      className={selectCls}
                    >
                      <option value="">Select Sub Sub-Category</option>
                      {subSubCategoryOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                
                  </div>
                </div>
              </div>
            </div>

            {/* ── Section 2: Basic Info ── */}
            <div className={sectionCls}>
              <h2 className={sectionTitleCls}>
                <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">
                  2
                </span>
                Basic Product Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                <div>
                  <label className={labelCls}>
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className={inputCls}
                    placeholder="Enter product name"
                  />
                </div>

                <div>
                  <label className={labelCls}>Product Type</label>
                  <input
                    type="text"
                    value={productType}
                    onChange={(e) => setProductType(e.target.value)}
                    className={inputCls}
                    placeholder="e.g. Premium, Standard"
                  />
                </div>

                <div>
                  <label className={labelCls}>Room Type</label>
                  <input
                    type="text"
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className={inputCls}
                    placeholder="e.g. Living Room, Bedroom"
                  />
                </div>

                <div>
                  <label className={labelCls}>Design Style</label>
                  <input
                    type="text"
                    value={designStyle}
                    onChange={(e) => setDesignStyle(e.target.value)}
                    className={inputCls}
                    placeholder="e.g. Modern, Rustic"
                  />
                </div>
              </div>

              {/* Product ID */}
              <div className="mt-5 max-w-sm">
                <label className={labelCls}>
                  Product ID / Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={productIdCode}
                  onChange={(e) => setProductIdCode(e.target.value)}
                  className={inputCls}
                  placeholder="e.g. PRD-00123"
                />
              </div>
            </div>

            {/* ── Section 3: Card Images ── */}
            <div className={sectionCls}>
              <h2 className={sectionTitleCls}>
                <span className="w-7 h-7 rounded-lg bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">
                  3
                </span>
                Card Images
              </h2>

              <div className="grid grid-cols-1 2xl:grid-cols-2 gap-5 md:gap-6">
                {/* Card Image */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                    <h3 className="text-base font-semibold text-blue-600">
                      🖼 Card Image
                    </h3>
                  
                  </div>

                  <div className="mb-5">
                    <label className={labelCls}>
                      Upload Card Image <span className="text-red-500">*</span>
                    </label>
                    <input
                      ref={cardImageRef}
                      type="file"
                      accept="image/*"
                      className={fileCls}
                      onChange={(e) =>
                        handleImageUpload(e, setCardImage, setCardImagePreview)
                      }
                    />
                  </div>

                  {cardImagePreview && (
                    <div className="mb-5 overflow-hidden rounded-2xl border border-gray-200">
                      <img
                        src={cardImagePreview}
                        alt="Card Preview"
                        className="w-full h-52 sm:h-64 object-cover"
                      />
                    </div>
                  )}

                  <div>
                    <label className={labelCls}>Card Image Alt Tag</label>
                    <input
                      type="text"
                      value={cardImageAlt}
                      onChange={(e) => setCardImageAlt(e.target.value)}
                      className={inputCls}
                      placeholder="Describe card image"
                    />
                  </div>
                </div>

                {/* Card Hover Image */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                    <h3 className="text-base font-semibold text-orange-600">
                      ✨ Card Hover Image
                    </h3>
                  
                  </div>

                  <div className="mb-5">
                    <label className={labelCls}>Upload Card Hover Image</label>
                    <input
                      ref={cardHoverImageRef}
                      type="file"
                      accept="image/*"
                      className={fileCls}
                      onChange={(e) =>
                        handleImageUpload(
                          e,
                          setCardHoverImage,
                          setCardHoverImagePreview,
                        )
                      }
                    />
                  </div>

                  {cardHoverImagePreview && (
                    <div className="mb-5 overflow-hidden rounded-2xl border border-gray-200">
                      <img
                        src={cardHoverImagePreview}
                        alt="Hover Preview"
                        className="w-full h-52 sm:h-64 object-cover"
                      />
                    </div>
                  )}

                  <div>
                    <label className={labelCls}>Card Hover Image Alt Tag</label>
                    <input
                      type="text"
                      value={cardHoverImageAlt}
                      onChange={(e) => setCardHoverImageAlt(e.target.value)}
                      className={inputCls}
                      placeholder="Describe hover image"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ── Section 4: Product Gallery ── */}
            <div className={sectionCls}>
              <h2 className={sectionTitleCls}>
                <span className="w-7 h-7 rounded-lg bg-yellow-100 text-yellow-700 flex items-center justify-center text-xs font-bold">
                  4
                </span>
                Product Gallery
              </h2>

              <div className="mb-5">
                <label className={labelCls}>
                  Upload Gallery Images (Multiple)
                </label>
                <input
                  ref={galleryRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className={fileCls}
                  onChange={handleGalleryUpload}
                />
              </div>

              {galleryImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-5">
                  {galleryImages.map((img, index) => (
                    <div
                      key={index}
                      className="relative group rounded-xl overflow-hidden border border-gray-200"
                    >
                      <img
                        src={img.preview}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-24 object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeGalleryImage(index)}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                      >
                        ✕
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white text-xs text-center py-1">
                        #{index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="max-w-lg">
                <label className={labelCls}>Gallery Images Alt Tag (All)</label>
                <input
                  type="text"
                  value={galleryAlt}
                  onChange={(e) => setGalleryAlt(e.target.value)}
                  className={inputCls}
                  placeholder="Common alt text for all gallery images"
                />
              </div>
            </div>

            {/* ── Section 5: Text Editors ── */}
            <div className={sectionCls}>
              <h2 className={sectionTitleCls}>
                <span className="w-7 h-7 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold">
                  5
                </span>
                Product Content
              </h2>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                <div>
                  <label className={labelCls}>Product Description</label>
                  <SimpleTextEditor
                    value={productDescription}
                    onChange={setProductDescription}
                    placeholder="Enter product description..."
                  />
                </div>

                <div>
                  <label className={labelCls}>Product Details</label>
                  <SimpleTextEditor
                    value={productDetailsText}
                    onChange={setProductDetailsText}
                    placeholder="Enter product details..."
                  />
                </div>

                <div>
                  <label className={labelCls}>Shipping & Returns Details</label>
                  <SimpleTextEditor
                    value={shippingReturns}
                    onChange={setShippingReturns}
                    placeholder="Enter shipping and returns info..."
                  />
                </div>
              </div>
            </div>

            {/* ── Buttons ── */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-2">
              <button
                type="button"
                onClick={resetForm}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition"
              >
                Reset
              </button>

              <button
                type="submit"
                disabled={loading}
                className={`w-full sm:w-auto px-8 py-3 rounded-xl text-white text-sm font-semibold transition ${
                  editId
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-green-600 hover:bg-green-700"
                } ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                {loading
                  ? "Please wait..."
                  : editId
                    ? "✓ Update Product"
                    : "+ Add Product"}
              </button>
            </div>
          </form>
        </div>

        {/* ── Product List Card ── */}
        <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                Product List
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Total Products: {filteredProducts.length}
              </p>
            </div>

            <div className="w-full lg:w-80">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full min-w-[1100px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {[
                    "Sr No.",
                    "Product Name",
                    "Category",
                    "Sub-Category",
                    "Product ID",
                    "Card Image",
                    "Hover Image",
                    "Gallery",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-4 text-left text-sm font-semibold text-gray-700 whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product, index) => (
                    <tr
                      key={product.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-4 text-sm text-gray-700">
                        {index + 1}
                      </td>

                      <td className="px-4 py-4">
                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {product.productName}
                          </p>
                          {product.productType && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {product.productType}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-4 text-sm text-gray-600">
                        {product.categoryName}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {product.subCategoryName}
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-xs font-mono bg-gray-100 text-gray-700 px-2 py-1 rounded-lg">
                          {product.productIdCode}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <img
                          src={product.cardImage}
                          alt={product.cardImageAlt}
                          className="w-16 h-16 rounded-xl object-cover border border-gray-200"
                        />
                      </td>

                      <td className="px-4 py-4">
                        {product.cardHoverImage ? (
                          <img
                            src={product.cardHoverImage}
                            alt={product.cardHoverImageAlt}
                            className="w-16 h-16 rounded-xl object-cover border border-gray-200"
                          />
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        {product.galleryImages.length > 0 ? (
                          <div className="flex items-center gap-1">
                            {product.galleryImages.slice(0, 3).map((img, i) => (
                              <img
                                key={i}
                                src={img}
                                alt={`Gallery ${i + 1}`}
                                className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                              />
                            ))}
                            {product.galleryImages.length > 3 && (
                              <span className="text-xs text-gray-500 font-medium ml-1">
                                +{product.galleryImages.length - 3}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="px-4 py-2 rounded-lg bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 transition"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-5 py-16 text-center text-gray-500"
                    >
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout */}
          <div className="lg:hidden p-4 space-y-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-2xl p-4 bg-white"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">
                        Product #{index + 1}
                      </p>
                      <h3 className="text-sm font-bold text-gray-800">
                        {product.productName}
                      </h3>
                      <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2 py-0.5 rounded mt-1 inline-block">
                        {product.productIdCode}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs text-gray-600 mb-4">
                    <div>
                      <span className="text-gray-400 font-medium">
                        Category:
                      </span>{" "}
                      {product.categoryName}
                    </div>
                    <div>
                      <span className="text-gray-400 font-medium">
                        Sub-Category:
                      </span>{" "}
                      {product.subCategoryName}
                    </div>
                    {product.productType && (
                      <div>
                        <span className="text-gray-400 font-medium">Type:</span>{" "}
                        {product.productType}
                      </div>
                    )}
                    {product.roomType && (
                      <div>
                        <span className="text-gray-400 font-medium">Room:</span>{" "}
                        {product.roomType}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Card Image
                      </p>
                      <img
                        src={product.cardImage}
                        alt={product.cardImageAlt}
                        className="w-full h-32 rounded-xl object-cover border border-gray-200"
                      />
                    </div>

                    {product.cardHoverImage ? (
                      <div>
                        <p className="text-xs font-medium text-gray-500 mb-2">
                          Hover Image
                        </p>
                        <img
                          src={product.cardHoverImage}
                          alt={product.cardHoverImageAlt}
                          className="w-full h-32 rounded-xl object-cover border border-gray-200"
                        />
                      </div>
                    ) : null}
                  </div>

                  {product.galleryImages.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Gallery ({product.galleryImages.length} images)
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {product.galleryImages.slice(0, 4).map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt=""
                            className="w-14 h-14 rounded-xl object-cover border border-gray-200"
                          />
                        ))}
                        {product.galleryImages.length > 4 && (
                          <div className="w-14 h-14 rounded-xl border border-gray-200 bg-gray-100 flex items-center justify-center text-xs text-gray-500 font-medium">
                            +{product.galleryImages.length - 4}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleEdit(product)}
                      className="w-full px-4 py-2.5 rounded-xl bg-blue-50 text-blue-600 text-sm font-semibold hover:bg-blue-100 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="w-full px-4 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-14 text-center text-gray-500">
                No products found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
