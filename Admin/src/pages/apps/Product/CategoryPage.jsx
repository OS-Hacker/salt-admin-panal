import React, { useState } from "react";

// ─────────────────────────────────────────────
// Shared Classes
// ─────────────────────────────────────────────
const inputCls =
  "w-full px-4 py-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

const labelCls = "block text-sm font-semibold text-gray-700 mb-2";

const sectionCls =
  "bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 md:p-6";

// ─────────────────────────────────────────────
// Toast (inline lightweight)
// ─────────────────────────────────────────────
const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "success") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  return {
    toasts,
    toast: {
      success: (m) => addToast(m, "success"),
      error: (m) => addToast(m, "error"),
      info: (m) => addToast(m, "info"),
    },
  };
};

const ToastContainer = ({ toasts }) => (
  <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
    {toasts.map((t) => (
      <div
        key={t.id}
        className={`px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white transition-all ${
          t.type === "success"
            ? "bg-green-600"
            : t.type === "error"
              ? "bg-red-500"
              : "bg-blue-500"
        }`}
      >
        {t.message}
      </div>
    ))}
  </div>
);

// ─────────────────────────────────────────────
// TAB 1 — Category
// ─────────────────────────────────────────────
const CategoryTab = ({ toast }) => {
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setCategoryName("");
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!categoryName.trim()) {
      toast.error("Category name is required");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (editId) {
        setCategories((prev) =>
          prev.map((c) => (c.id === editId ? { ...c, categoryName } : c)),
        );
        toast.success("Category updated successfully");
      } else {
        setCategories((prev) => [
          ...prev,
          { id: crypto.randomUUID(), categoryName },
        ]);
        toast.success("Category added successfully");
      }
      resetForm();
      setLoading(false);
    }, 500);
  };

  const handleEdit = (cat) => {
    setEditId(cat.id);
    setCategoryName(cat.categoryName);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.info("Edit mode enabled");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this category?")) return;
    setCategories((prev) => prev.filter((c) => c.id !== id));
    toast.success("Category deleted successfully");
  };

  const filtered = categories.filter((c) =>
    c.categoryName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Form Card */}
      <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            1. Category
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage top-level product categories
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
          <div className={sectionCls}>
            <div className="max-w-lg">
              <label className={labelCls}>
                Category Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className={inputCls}
                placeholder="e.g. Electronics"
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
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
                    ? "✓ Update Category"
                    : "+ Add Category"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* List Card */}
      <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Category List</h3>
            <p className="text-sm text-gray-500 mt-1">
              Total: {filtered.length}
            </p>
          </div>
          <div className="w-full lg:w-72">
            <input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {["Sr No.", "Category Name", "Actions"].map((h) => (
                  <th
                    key={h}
                    className={`px-5 py-4 text-sm font-semibold text-gray-700 ${
                      h === "Actions" ? "text-center" : "text-left"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((cat, i) => (
                  <tr
                    key={cat.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="px-5 py-4 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                      {cat.categoryName}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(cat.id)}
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
                    colSpan="3"
                    className="px-5 py-16 text-center text-gray-400 text-sm"
                  >
                    No categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden p-4 space-y-3">
          {filtered.length > 0 ? (
            filtered.map((cat, i) => (
              <div
                key={cat.id}
                className="border border-gray-200 rounded-2xl p-4 bg-white"
              >
                <p className="text-xs text-gray-400 mb-1">#{i + 1}</p>
                <p className="text-sm font-bold text-gray-800 mb-3">
                  {cat.categoryName}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="flex-1 py-2.5 rounded-xl bg-blue-50 text-blue-600 text-sm font-semibold hover:bg-blue-100 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id)}
                    className="flex-1 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-gray-400 text-sm">
              No categories found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// TAB 2 — Sub-Category
// ─────────────────────────────────────────────
const SubCategoryTab = ({ toast }) => {
  const [categoryName, setCategoryName] = useState("");
  const [subCategoryName, setSubCategoryName] = useState("");
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const CATEGORIES = [
    "Electronics",
    "Clothing",
    "Furniture",
    "Sports",
    "Books",
  ];

  const resetForm = () => {
    setCategoryName("");
    setSubCategoryName("");
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!categoryName) {
      toast.error("Category is required");
      return;
    }
    if (!subCategoryName.trim()) {
      toast.error("Sub-Category name is required");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (editId) {
        setItems((prev) =>
          prev.map((c) =>
            c.id === editId ? { ...c, categoryName, subCategoryName } : c,
          ),
        );
        toast.success("Sub-Category updated successfully");
      } else {
        setItems((prev) => [
          ...prev,
          { id: crypto.randomUUID(), categoryName, subCategoryName },
        ]);
        toast.success("Sub-Category added successfully");
      }
      resetForm();
      setLoading(false);
    }, 500);
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setCategoryName(item.categoryName);
    setSubCategoryName(item.subCategoryName);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.info("Edit mode enabled");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this sub-category?")) return;
    setItems((prev) => prev.filter((c) => c.id !== id));
    toast.success("Sub-Category deleted successfully");
  };

  const filtered = items.filter(
    (c) =>
      c.categoryName.toLowerCase().includes(search.toLowerCase()) ||
      c.subCategoryName.toLowerCase().includes(search.toLowerCase()),
  );

  const selectCls =
    "w-full px-4 py-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition appearance-none";

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            2. Sub-Category
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage sub-categories under each category
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
          <div className={sectionCls}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                    <option value="">Select category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    ▾
                  </span>
                </div>
              </div>

              <div>
                <label className={labelCls}>
                  Sub-Category Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={subCategoryName}
                  onChange={(e) => setSubCategoryName(e.target.value)}
                  className={inputCls}
                  placeholder="e.g. Mobile Phones"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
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
                    ? "✓ Update Sub-Category"
                    : "+ Add Sub-Category"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* List */}
      <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Sub-Category List
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Total: {filtered.length}
            </p>
          </div>
          <div className="w-full lg:w-72">
            <input
              type="text"
              placeholder="Search sub-category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {[
                  "Sr No.",
                  "Category Name",
                  "Sub-Category Name",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className={`px-5 py-4 text-sm font-semibold text-gray-700 ${h === "Actions" ? "text-center" : "text-left"}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, i) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="px-5 py-4 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-5 py-4">
                      <span className="text-xs bg-purple-50 text-purple-600 px-3 py-1 rounded-full font-medium">
                        {item.categoryName}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                      {item.subCategoryName}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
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
                    colSpan="4"
                    className="px-5 py-16 text-center text-gray-400 text-sm"
                  >
                    No sub-categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden p-4 space-y-3">
          {filtered.length > 0 ? (
            filtered.map((item, i) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-2xl p-4"
              >
                <p className="text-xs text-gray-400 mb-1">#{i + 1}</p>
                <span className="text-xs bg-purple-50 text-purple-600 px-2.5 py-1 rounded-full font-medium inline-block mb-2">
                  {item.categoryName}
                </span>
                <p className="text-sm font-bold text-gray-800 mb-3">
                  {item.subCategoryName}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 py-2.5 rounded-xl bg-blue-50 text-blue-600 text-sm font-semibold hover:bg-blue-100 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-gray-400 text-sm">
              No sub-categories found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// TAB 3 — Sub Sub-Category
// ─────────────────────────────────────────────
const SubSubCategoryTab = ({ toast }) => {
  const [categoryName, setCategoryName] = useState("");
  const [subCategoryName, setSubCategoryName] = useState("");
  const [subSubCategoryName, setSubSubCategoryName] = useState("");
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const CATEGORIES = [
    "Electronics",
    "Clothing",
    "Furniture",
    "Sports",
    "Books",
  ];
 
  const SUB_CATEGORIES = {
    Electronics: ["Mobile Phones", "Laptops", "Cameras", "Accessories"],
    Clothing: ["Men's", "Women's", "Kids'", "Sports Wear"],
    Furniture: ["Living Room", "Bedroom", "Office", "Outdoor"],
    Sports: ["Cricket", "Football", "Swimming", "Gym"],
    Books: ["Fiction", "Non-Fiction", "Academic", "Comics"],
  };

  const availableSubs = categoryName ? SUB_CATEGORIES[categoryName] || [] : [];

  const resetForm = () => {
    setCategoryName("");
    setSubCategoryName("");
    setSubSubCategoryName("");
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!categoryName) {
      toast.error("Category is required");
      return;
    }
    if (!subCategoryName) {
      toast.error("Sub-Category is required");
      return;
    }
    if (!subSubCategoryName.trim()) {
      toast.error("Sub Sub-Category name is required");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (editId) {
        setItems((prev) =>
          prev.map((c) =>
            c.id === editId
              ? { ...c, categoryName, subCategoryName, subSubCategoryName }
              : c,
          ),
        );
        toast.success("Sub Sub-Category updated successfully");
      } else {
        setItems((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            categoryName,
            subCategoryName,
            subSubCategoryName,
          },
        ]);
        toast.success("Sub Sub-Category added successfully");
      }
      resetForm();
      setLoading(false);
    }, 500);
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setCategoryName(item.categoryName);
    setSubCategoryName(item.subCategoryName);
    setSubSubCategoryName(item.subSubCategoryName);
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast.info("Edit mode enabled");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this sub sub-category?")) return;
    setItems((prev) => prev.filter((c) => c.id !== id));
    toast.success("Sub Sub-Category deleted successfully");
  };

  const filtered = items.filter(
    (c) =>
      c.categoryName.toLowerCase().includes(search.toLowerCase()) ||
      c.subCategoryName.toLowerCase().includes(search.toLowerCase()) ||
      c.subSubCategoryName.toLowerCase().includes(search.toLowerCase()),
  );

  const selectCls =
    "w-full px-4 py-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition appearance-none";

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            3. Sub Sub-Category
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage deeper category hierarchy
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
          <div className={sectionCls}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Category */}
              <div>
                <label className={labelCls}>
                  Category Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={categoryName}
                    onChange={(e) => {
                      setCategoryName(e.target.value);
                      setSubCategoryName("");
                    }}
                    className={selectCls}
                  >
                    <option value="">Select category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Sub-Category */}
              <div>
                <label className={labelCls}>
                  Sub-Category Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={subCategoryName}
                    onChange={(e) => setSubCategoryName(e.target.value)}
                    className={selectCls}
                    disabled={!categoryName}
                  >
                    <option value="">Select sub-category</option>
                    {availableSubs.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Sub Sub-Category */}
              <div>
                <label className={labelCls}>
                  Sub Sub-Category Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={subSubCategoryName}
                  onChange={(e) => setSubSubCategoryName(e.target.value)}
                  className={inputCls}
                  placeholder="e.g. iPhone Cases"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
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
                    ? "✓ Update"
                    : "+ Add Sub Sub-Category"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* List */}
      <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
        <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Sub Sub-Category List
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Total: {filtered.length}
            </p>
          </div>
          <div className="w-full lg:w-72">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {[
                  "Sr No.",
                  "Category",
                  "Sub-Category",
                  "Sub Sub-Category",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className={`px-5 py-4 text-sm font-semibold text-gray-700 ${h === "Actions" ? "text-center" : "text-left"}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, i) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="px-5 py-4 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-5 py-4">
                      <span className="text-xs bg-orange-50 text-orange-600 px-3 py-1 rounded-full font-medium">
                        {item.categoryName}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs bg-amber-50 text-amber-600 px-3 py-1 rounded-full font-medium">
                        {item.subCategoryName}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                      {item.subSubCategoryName}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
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
                    colSpan="5"
                    className="px-5 py-16 text-center text-gray-400 text-sm"
                  >
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden p-4 space-y-3">
          {filtered.length > 0 ? (
            filtered.map((item, i) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-2xl p-4"
              >
                <p className="text-xs text-gray-400 mb-2">#{i + 1}</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-xs bg-orange-50 text-orange-600 px-2.5 py-1 rounded-full font-medium">
                    {item.categoryName}
                  </span>
                  <span className="text-xs bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full font-medium">
                    {item.subCategoryName}
                  </span>
                </div>
                <p className="text-sm font-bold text-gray-800 mb-3">
                  {item.subSubCategoryName}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 py-2.5 rounded-xl bg-blue-50 text-blue-600 text-sm font-semibold hover:bg-blue-100 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-gray-400 text-sm">
              No records found
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Root Component
// ─────────────────────────────────────────────
const CategoryPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const { toasts, toast } = useToast();

  const tabs = [
    { label: "1. Category", short: "Category" },
    { label: "2. Sub-Category", short: "Sub-Cat" },
    { label: "3. Sub Sub-Category", short: "Sub Sub" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-3 sm:px-4 md:px-6 py-4 sm:py-6">
      <ToastContainer toasts={toasts} />

      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Category Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage categories, sub-categories, and sub sub-categories
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-gray-200 rounded-2xl p-1.5 mb-6 shadow-sm overflow-x-auto">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex-1 min-w-fit px-4 py-2.5 rounded-xl text-sm font-semibold transition whitespace-nowrap ${
                activeTab === i
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.short}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 0 && <CategoryTab toast={toast} />}
        {activeTab === 1 && <SubCategoryTab toast={toast} />}
        {activeTab === 2 && <SubSubCategoryTab toast={toast} />}
      </div>
    </div>
  );
};

export default CategoryPage;
