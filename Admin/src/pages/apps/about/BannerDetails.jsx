import React, { useState, useRef } from "react";

const BannerDetails = () => {
  // ── Form State ────────────────────────────────────────────────
  const [bannerTitle, setBannerTitle] = useState("");
  const [bannerAltTag, setBannerAltTag] = useState("");

  // ── Media State ───────────────────────────────────────────────
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const imageRef = useRef();

  // ── Toast State ───────────────────────────────────────────────
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  // ── Helpers ───────────────────────────────────────────────────
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  // ── Submit ────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bannerTitle.trim()) {
      showToast("Please enter a banner title.", "error");
      return;
    }

    const payload = { bannerTitle, bannerAltTag, imageFile };
    console.log("Form Payload:", payload);
    showToast("Banner details saved successfully!");
  };

  // ── Reusable Tailwind Classes ─────────────────────────────────
  const inputCls =
    "w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition";

  const labelCls =
    "block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide";

  const fileCls =
    "w-full px-3 py-2 text-sm text-gray-500 bg-gray-50 border border-dashed border-gray-300 rounded-lg cursor-pointer";

  const sectionCls =
    "bg-gray-50 border border-gray-200 rounded-xl p-5 mb-5";

  return (
    <div className="w-full min-h-screen bg-gray-100 px-4 py-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

        {/* ── Page Header ── */}
        <div className="mb-7 pb-5 border-b border-gray-100">
          <h1 className="text-xl font-bold text-gray-900 mb-1">Banner Details</h1>
          <p className="text-xs text-gray-400">Manage your about page banner content from here</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* ── Section 1: Banner Info ── */}
          <div className={sectionCls}>
            <div className="mb-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
                <span>🏷️</span> Banner Information
              </p>
              <p className="text-xs text-gray-400">Set the title and alt tag for the banner</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>
                  Banner Title <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputCls}
                  type="text"
                  placeholder="e.g. About Us"
                  value={bannerTitle}
                  onChange={(e) => setBannerTitle(e.target.value)}
                />
              </div>

              <div>
                <label className={labelCls}>Banner Alt Tag</label>
                <input
                  className={inputCls}
                  type="text"
                  placeholder="e.g. About us page banner image"
                  value={bannerAltTag}
                  onChange={(e) => setBannerAltTag(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* ── Section 2: Banner Image ── */}
          <div className={sectionCls}>
            <div className="mb-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
                <span>🖼️</span> Banner Image
              </p>
              <p className="text-xs text-gray-400">Upload the image displayed in the banner area</p>
            </div>

            <div>
              <label className={labelCls}>Upload Image</label>
              <input
                ref={imageRef}
                className={fileCls}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {imagePreview && (
                <div className="mt-3 rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={imagePreview}
                    alt="Banner preview"
                    className="w-full max-h-48 object-cover block"
                  />
                </div>
              )}
              {imageFile && (
                <p className="text-xs text-gray-500 mt-1.5">📎 {imageFile.name}</p>
              )}
            </div>
          </div>

          {/* ── Submit ── */}
          <div className="flex justify-end mt-2">
            <button
              type="submit"
              className="flex items-center gap-2 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 px-8 py-2.5 rounded-xl transition"
            >
              ✓ Save Details
            </button>
          </div>
        </form>
      </div>

      {/* ── Toast Notification ── */}
      {toast.show && (
        <div
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-lg text-sm font-medium text-white z-50 shadow-lg ${
            toast.type === "error" ? "bg-red-600" : "bg-green-600"
          }`}
        >
          {toast.type === "error" ? "⚠️" : "✓"} {toast.message}
        </div>
      )}
    </div>
  );
};

export default BannerDetails;
