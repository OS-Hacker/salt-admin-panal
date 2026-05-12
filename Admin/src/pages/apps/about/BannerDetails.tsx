import React, { useState } from "react";

const BannerDetails: React.FC = () => {
  const [form, setForm] = useState({
    bannerTitle: "",
    bannerAltTag: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [editing, setEditing] = useState({ bannerTitle: false });
  const [errors, setErrors] = useState<{ bannerTitle?: string }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === "bannerTitle" && e.target.value)
      setErrors((prev) => ({ ...prev, bannerTitle: undefined }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.bannerTitle.trim()) {
      setErrors({ bannerTitle: "Banner Title is required." });
      return;
    }
    console.log({ ...form, image });
  };

  return (
    <div className="min-h-screen flex items-start justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight text-center">
            About Us — Banner Details
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Row 1 — Banner Title */}
          <div className="grid grid-cols-[2rem_1fr_4rem] sm:grid-cols-[3rem_1fr_5rem] items-center px-4 sm:px-6 py-4 border-b border-gray-100 gap-x-2">
            <span className="text-sm text-gray-500">1</span>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Banner Title
              </label>
              {editing.bannerTitle ? (
                <input
                  type="text"
                  name="bannerTitle"
                  value={form.bannerTitle}
                  onChange={handleChange}
                  required
                  autoFocus
                  className={`w-full border rounded-lg px-3 py-1.5 text-sm outline-none  ${
                    errors.bannerTitle ? "border-red-400" : "border-gray-300"
                  }`}
                  placeholder="Enter banner title"
                />
              ) : (
                <p className="text-sm text-gray-600 min-h-[28px]">
                  {form.bannerTitle || (
                    <span className="text-gray-400 italic">—</span>
                  )}
                </p>
              )}
              {errors.bannerTitle && (
                <p className="text-xs text-red-500 mt-1">{errors.bannerTitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() =>
                setEditing((prev) => ({ ...prev, bannerTitle: !prev.bannerTitle }))
              }
              className="text-md text-blue-600 hover:underline font-medium"
            >
              {editing.bannerTitle ? "Done" : "Edit"}
            </button>
          </div>

          {/* Row 2 — Banner Image */}
          <div className="grid grid-cols-[2rem_1fr_4rem] sm:grid-cols-[3rem_1fr_5rem] items-center px-4 sm:px-6 py-4 border-b border-gray-100 gap-x-2">
            <span className="text-sm text-gray-500">2</span>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Banner Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full text-sm text-gray-600 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-yellow-100 file:text-yellow-800 hover:file:bg-yellow-200 cursor-pointer"
              />
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mt-2 h-20 w-auto rounded-md object-cover border border-gray-200"
                />
              )}
            </div>
            <span />
          </div>

          {/* Row 3 — Banner Alt Tag */}
          <div className="grid grid-cols-[2rem_1fr_4rem] sm:grid-cols-[3rem_1fr_5rem] items-center px-4 sm:px-6 py-4 border-b border-gray-100 gap-x-2">
            <span className="text-sm text-gray-500">3</span>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Banner Alt Tag
              </label>
              <input
                type="text"
                name="bannerAltTag"
                value={form.bannerAltTag}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm outline-none "
                placeholder="Enter alt tag"
              />
            </div>
            <span />
          </div>

          {/* Submit */}
          <div className="px-4 sm:px-6 py-4 flex justify-end">
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold text-sm px-5 py-2 rounded-lg transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BannerDetails;