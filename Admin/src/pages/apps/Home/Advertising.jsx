import React, { useState, useRef } from "react";
import { toast } from "react-toastify";

const RECOMMENDED_SIZE = "1200 × 400 px (JPG/PNG/WebP)";

const emptyForm = () => ({
  id: Date.now(),
  bannerTitle: "",
  bannerImage: null,
  bannerImagePreview: null,
  altTag: "",
  bannerCategoryLink: "",
});

const Advertising = () => {
  const [banners, setBanners] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const fileRef = useRef();

  // ── Modal Controls ────────────────────────────────────────────
  const openAdd = () => {
    setForm(emptyForm());
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (banner) => {
    setForm({ ...banner });
    setEditingId(banner.id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setForm(null);
    setEditingId(null);
  };

  // ── Image Upload ──────────────────────────────────────────────
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) =>
      setForm((prev) => ({
        ...prev,
        bannerImage: file,
        bannerImagePreview: ev.target.result,
      }));
    reader.readAsDataURL(file);
    toast.success("Banner image selected");
  };

  // ── Save ──────────────────────────────────────────────────────
  const handleSave = () => {
    if (!form.bannerTitle.trim()) {
      toast.error("Banner Title is required");
      return;
    }
    if (!form.bannerImage && !form.bannerImagePreview) {
      toast.error("Banner Image is required");
      return;
    }

    if (editingId) {
      setBanners((prev) =>
        prev.map((b) => (b.id === editingId ? { ...form } : b)),
      );
      toast.success("Banner updated successfully");
    } else {
      setBanners((prev) => [...prev, { ...form, id: Date.now() }]);
      toast.success("Banner added successfully");
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    toast.success("Banner removed");
  };

  // ── Shared class strings (saved UI style) ─────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

  const labelCls = "block text-sm font-semibold text-gray-700 mb-2";

  const fileCls =
    "w-full text-sm text-gray-500 border border-dashed border-gray-300 rounded-2xl bg-gray-50 file:mr-4 file:border-0 file:bg-blue-50 file:px-4 file:py-3 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer";

  return (
    <div className="min-h-screen bg-gray-100 px-3 sm:px-5 py-6 md:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Card */}
        <div className="border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden mb-6">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                🖼️ Advertising Banner
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage promotional banners displayed on your site
              </p>
            </div>
            <button
              onClick={openAdd}
              className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition shadow-md shadow-blue-100 whitespace-nowrap"
            >
              + Add Banner
            </button>
          </div>

          {/* Table / Empty State */}
          <div className="p-4 sm:p-6 md:p-8">
            {banners.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <div className="text-5xl mb-4">🖼️</div>
                <p className="text-lg font-semibold text-gray-500">
                  No banners added yet
                </p>
                <p className="text-sm mt-1">
                  Click "+ Add Banner" to get started
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-gray-200">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                      <th className="px-4 py-4 font-bold text-gray-700 w-14">
                        Sr. No.
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Banner Title
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Banner Image
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Alt Tag
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Category Link
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {banners.map((banner, index) => (
                      <tr
                        key={banner.id}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="px-4 py-4 text-gray-500 font-medium">
                          {index + 1}
                        </td>
                        <td className="px-4 py-4 font-semibold text-gray-800">
                          {banner.bannerTitle}
                        </td>
                        <td className="px-4 py-4">
                          {banner.bannerImagePreview ? (
                            <img
                              src={banner.bannerImagePreview}
                              alt={banner.altTag || banner.bannerTitle}
                              className="h-12 w-auto max-w-[160px] object-cover rounded-xl border border-gray-100 bg-gray-50"
                            />
                          ) : (
                            <span className="text-gray-400 italic text-xs">
                              No image
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-gray-600">
                          {banner.altTag || (
                            <span className="text-gray-400 italic">—</span>
                          )}
                        </td>
                        <td className="px-4 py-4 max-w-[180px]">
                          {banner.bannerCategoryLink ? (
                            <a
                              href={banner.bannerCategoryLink}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 hover:underline truncate block"
                              title={banner.bannerCategoryLink}
                            >
                              {banner.bannerCategoryLink}
                            </a>
                          ) : (
                            <span className="text-gray-400 italic">—</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEdit(banner)}
                              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-semibold transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(banner.id)}
                              className="px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Add / Edit Modal ──────────────────────────────────── */}
      {showModal && form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeModal}
          />

          {/* Modal Card */}
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? "✏️ Edit Banner" : "➕ Add New Banner"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Fill in the details below
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition text-xl font-bold leading-none"
              >
                ×
              </button>
            </div>

            {/* Modal Body — scrollable */}
            <div className="px-6 py-6 space-y-5 overflow-y-auto">
              {/* Banner Title */}
              <div>
                <label className={labelCls}>
                  Banner Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Enter banner title"
                  value={form.bannerTitle}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      bannerTitle: e.target.value,
                    }))
                  }
                />
              </div>

              {/* Banner Image */}
              <div>
                <label className={labelCls}>
                  Banner Image <span className="text-red-500">*</span>
                </label>
                <p className="text-xs text-gray-400 mb-2">
                  Recommended size: {RECOMMENDED_SIZE}
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className={fileCls}
                  onChange={handleImageChange}
                />
                {form.bannerImagePreview && (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                    <img
                      src={form.bannerImagePreview}
                      alt="Preview"
                      className="w-full h-36 object-cover"
                    />
                    <div className="px-4 py-2 text-xs text-gray-500 border-t border-gray-100">
                      📎 {form.bannerImage?.name}
                    </div>
                  </div>
                )}
              </div>

              {/* Alt Tag */}
              <div>
                <label className={labelCls}>Alt Tag</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Describe the banner image"
                  value={form.altTag}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, altTag: e.target.value }))
                  }
                />
              </div>

              {/* Banner Category Link */}
              <div>
                <label className={labelCls}>Banner Category Link</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="https://example.com/category"
                  value={form.bannerCategoryLink}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      bannerCategoryLink: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3 flex-shrink-0">
              <button
                onClick={closeModal}
                className="px-6 py-3 rounded-2xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-semibold text-sm transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-lg shadow-green-200 transition"
              >
                ✓ {editingId ? "Update Banner" : "Save Banner"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Advertising;
