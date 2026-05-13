import React, { useRef, useState } from "react";
import { toast } from "react-toastify";

const BannerDetails = () => {
  // ── Form State ────────────────────────────────────────────────
  const [bannerTitle, setBannerTitle] = useState("");
  const [bannerAltTag, setBannerAltTag] = useState("");

  // ── Media State ───────────────────────────────────────────────
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const imageRef = useRef();

  // ── Image Upload ──────────────────────────────────────────────
  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;

    if (!file) return;

    // Validate Image
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }

    // Validate Size
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be below 5MB");
      return;
    }

    setImageFile(file);

    const reader = new FileReader();

    reader.onload = (ev) => {
      setImagePreview(ev.target.result);
    };

    reader.readAsDataURL(file);

    toast.success("Image uploaded successfully");
  };

  // ── Reset Form ────────────────────────────────────────────────
  const handleReset = () => {
    setBannerTitle("");
    setBannerAltTag("");
    setImageFile(null);
    setImagePreview(null);

    if (imageRef.current) {
      imageRef.current.value = "";
    }

    toast.info("Form reset successfully");
  };

  // ── Submit ────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bannerTitle.trim()) {
      toast.error("Please enter banner title");
      return;
    }

    if (!imageFile) {
      toast.error("Please upload banner image");
      return;
    }

    const payload = {
      bannerTitle,
      bannerAltTag,
      imageFile,
    };

    console.log("Form Payload:", payload);

    toast.success("Banner details saved successfully");
  };

  // ── Reusable Classes ──────────────────────────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

  const labelCls =
    "block text-sm font-semibold text-gray-700 mb-2";

  const fileCls =
    "w-full text-sm text-gray-500 border border-dashed border-gray-300 rounded-2xl bg-gray-50 file:mr-4 file:border-0 file:bg-blue-50 file:px-4 file:py-3 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer";

  const sectionCls =
    "bg-gray-50 border border-gray-200 rounded-3xl p-5 md:p-7 shadow-sm";

  return (
  

          <div className="min-h-screen bg-gray-100 from-gray-100  to-gray-100 px-3 sm:px-5 py-6 md:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Card */}
        <div className="border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden mb-6">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
              Banner Management
            </h1>

            <p className="text-sm text-gray-500 mt-1">
                Manage your website banner details and image
            </p>
          </div>
          

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-4 sm:p-6 md:p-10 space-y-6"
          >
            {/* Banner Information */}
            <div className={sectionCls}>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  🏷️ Banner Information
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Add banner title and alt tag
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Banner Title */}
                <div>
                  <label className={labelCls}>
                    Banner Title{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    className={inputCls}
                    type="text"
                    placeholder="Enter banner title"
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                  />
                </div>

                {/* Alt Tag */}
                <div>
                  <label className={labelCls}>
                    Banner Alt Tag
                  </label>

                  <input
                    className={inputCls}
                    type="text"
                    placeholder="Describe banner image"
                    value={bannerAltTag}
                    onChange={(e) => setBannerAltTag(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Banner Image */}
            <div className={sectionCls}>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  🖼️ Banner Image
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Upload banner image for website
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-3xl p-5">
                <label className={labelCls}>
                  Upload Image
                </label>

                <input
                  ref={imageRef}
                  className={fileCls}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                {/* Image Preview */}
                {imagePreview && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
                    <img
                      src={imagePreview}
                      alt="Banner preview"
                      className="w-full h-52 sm:h-64 md:h-80 object-cover"
                    />
                  </div>
                )}

                {/* File Name */}
                {imageFile && (
                  <div className="mt-4 flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-3 rounded-2xl text-sm">
                    📎 {imageFile.name}
                  </div>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-8 py-3 rounded-2xl border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-50 transition"
              >
                Reset
              </button>

              <button
                type="submit"
                className="px-8 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg shadow-green-200 transition"
              >
                ✓ Save Details
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BannerDetails;