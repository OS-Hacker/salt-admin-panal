import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

// ======================================================
// FUTURE IMPORTS
// ======================================================

/*
import axios from "axios";
*/

const BannerDetails = () => {
  // ─────────────────────────────────────────────
  // Form State
  // ─────────────────────────────────────────────
  const [bannerName, setBannerName] = useState("");

  const [mobileBanner, setMobileBanner] = useState(null);
  const [mobileBannerPreview, setMobileBannerPreview] = useState("");
  const [mobileBannerAlt, setMobileBannerAlt] = useState("");

  const [desktopBanner, setDesktopBanner] = useState(null);
  const [desktopBannerPreview, setDesktopBannerPreview] = useState("");
  const [desktopBannerAlt, setDesktopBannerAlt] = useState("");

  // ─────────────────────────────────────────────
  // Banner List State
  // ─────────────────────────────────────────────
  const [banners, setBanners] = useState([]);

  // Edit State
  const [editId, setEditId] = useState(null);

  // Search
  const [search, setSearch] = useState("");

  // Loading
  const [loading, setLoading] = useState(false);

  // ─────────────────────────────────────────────
  // Refs
  // ─────────────────────────────────────────────
  const mobileBannerRef = useRef(null);
  const desktopBannerRef = useRef(null);

  // ─────────────────────────────────────────────
  // FUTURE FETCH API
  // ─────────────────────────────────────────────

  useEffect(() => {
    // fetchBanners();
  }, []);

  /*
  const fetchBanners = async () => {
    try {
      const response = await axios.get("/api/banner");

      setBanners(response.data.data);

      toast.success("Banners fetched successfully");

    } catch (error) {
      console.error(error);

      toast.error("Failed to fetch banners");
    }
  };
  */

  // ─────────────────────────────────────────────
  // Upload Handler
  // ─────────────────────────────────────────────
  const handleImageUpload = (e, setterFile, setterPreview) => {
    const file = e.target.files[0];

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

    setterFile(file);

    const reader = new FileReader();

    reader.onload = (event) => {
      setterPreview(event.target.result);
    };

    reader.readAsDataURL(file);
  };

  // ─────────────────────────────────────────────
  // Reset Form
  // ─────────────────────────────────────────────
  const resetForm = () => {
    setBannerName("");

    setMobileBanner(null);
    setMobileBannerPreview("");
    setMobileBannerAlt("");

    setDesktopBanner(null);
    setDesktopBannerPreview("");
    setDesktopBannerAlt("");

    setEditId(null);

    if (mobileBannerRef.current) {
      mobileBannerRef.current.value = "";
    }

    if (desktopBannerRef.current) {
      desktopBannerRef.current.value = "";
    }
  };

  // ─────────────────────────────────────────────
  // Submit
  // ─────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!bannerName.trim()) {
      toast.error("Banner name is required");
      return;
    }

    if (!mobileBannerPreview) {
      toast.error("Mobile banner is required");
      return;
    }

    if (!desktopBannerPreview) {
      toast.error("Desktop banner is required");
      return;
    }

    try {
      setLoading(true);

      // ======================================================
      // FUTURE API FORM DATA
      // ======================================================

      const formData = new FormData();

      formData.append("bannerName", bannerName);

      formData.append("mobileBanner", mobileBanner);
      formData.append("mobileBannerAlt", mobileBannerAlt);

      formData.append("desktopBanner", desktopBanner);
      formData.append("desktopBannerAlt", desktopBannerAlt);

      // ======================================================
      // UPDATE API
      // ======================================================

      if (editId) {
        /*
        const response = await axios.put(
          `/api/banner/${editId}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        */

        // Temporary Local Update
        const updatedBanner = {
          id: editId,

          bannerName,

          mobileBanner: mobileBannerPreview,
          mobileBannerAlt,

          desktopBanner: desktopBannerPreview,
          desktopBannerAlt,
        };

        setBanners((prev) =>
          prev.map((item) =>
            item.id === editId ? updatedBanner : item
          )
        );

        toast.success("Banner updated successfully");
      }

      // ======================================================
      // ADD API
      // ======================================================

      else {
        /*
        const response = await axios.post(
          "/api/banner",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        */

        // Temporary Local Add
        const newBanner = {
          id: crypto.randomUUID(),

          bannerName,

          mobileBanner: mobileBannerPreview,
          mobileBannerAlt,

          desktopBanner: desktopBannerPreview,
          desktopBannerAlt,
        };

        setBanners((prev) => [...prev, newBanner]);

        toast.success("Banner added successfully");
      }

      resetForm();
    } catch (error) {
      console.error(error);

      /*
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong");
      }
      */

      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────────
  // Edit
  // ─────────────────────────────────────────────
  const handleEdit = (banner) => {
    setEditId(banner.id);

    setBannerName(banner.bannerName);

    setMobileBannerPreview(banner.mobileBanner);
    setMobileBannerAlt(banner.mobileBannerAlt);

    setDesktopBannerPreview(banner.desktopBanner);
    setDesktopBannerAlt(banner.desktopBannerAlt);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    toast.info("Edit mode enabled");
  };

  // ─────────────────────────────────────────────
  // Delete
  // ─────────────────────────────────────────────
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this banner?"
    );

    if (!confirmDelete) return;

    try {
      /*
      await axios.delete(`/api/banner/${id}`);
      */

      setBanners((prev) =>
        prev.filter((item) => item.id !== id)
      );

      toast.success("Banner deleted successfully");
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete banner");
    }
  };

  // ─────────────────────────────────────────────
  // Filtered Banners
  // ─────────────────────────────────────────────
  const filteredBanners = banners.filter((item) =>
    item.bannerName.toLowerCase().includes(search.toLowerCase())
  );

  // ─────────────────────────────────────────────
  // Classes
  // ─────────────────────────────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

  const fileCls =
    "w-full text-sm text-gray-500 file:mr-3 file:mb-2 sm:file:mb-0 file:py-2.5 file:px-4 file:border-0 file:rounded-lg file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 border border-dashed border-gray-300 rounded-xl bg-gray-50 cursor-pointer";

  const labelCls =
    "block text-sm font-semibold text-gray-700 mb-2";

  const sectionCls =
    "bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 md:p-6";

  return (
    <div className="min-h-screen bg-gray-100 px-3 sm:px-4 md:px-6 py-4 sm:py-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden mb-6">
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
              Banner Management
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Add, edit and delete website banners
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-4 sm:p-5 md:p-8">
            <div className={sectionCls}>
              {/* Banner Name */}
              <div className="mb-6">
                <label className={labelCls}>
                  Banner Name{" "}
                  <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  value={bannerName}
                  onChange={(e) => setBannerName(e.target.value)}
                  className={inputCls}
                  placeholder="Enter banner name"
                />
              </div>

              {/* Banner Grid */}
              <div className="grid grid-cols-1 2xl:grid-cols-2 gap-5 md:gap-6">
                {/* Mobile Banner */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                    <h3 className="text-base font-semibold text-blue-600">
                      📱 Mobile Banner
                    </h3>
                  </div>

                  <div className="mb-5">
                    <label className={labelCls}>
                      Upload Mobile Banner
                    </label>

                    <input
                      ref={mobileBannerRef}
                      type="file"
                      accept="image/*"
                      className={fileCls}
                      onChange={(e) =>
                        handleImageUpload(
                          e,
                          setMobileBanner,
                          setMobileBannerPreview
                        )
                      }
                    />
                  </div>

                  {mobileBannerPreview && (
                    <div className="mb-5 overflow-hidden rounded-2xl border border-gray-200">
                      <img
                        src={mobileBannerPreview}
                        alt="Preview"
                        className="w-full h-52 sm:h-64 object-cover"
                      />
                    </div>
                  )}

                  <div>
                    <label className={labelCls}>
                      Mobile Banner Alt Tag
                    </label>

                    <input
                      type="text"
                      value={mobileBannerAlt}
                      onChange={(e) =>
                        setMobileBannerAlt(e.target.value)
                      }
                      className={inputCls}
                      placeholder="Describe mobile banner"
                    />
                  </div>
                </div>

                {/* Desktop Banner */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                    <h3 className="text-base font-semibold text-green-600">
                      🖥 Desktop Banner
                    </h3>
                  </div>

                  <div className="mb-5">
                    <label className={labelCls}>
                      Upload Desktop Banner
                    </label>

                    <input
                      ref={desktopBannerRef}
                      type="file"
                      accept="image/*"
                      className={fileCls}
                      onChange={(e) =>
                        handleImageUpload(
                          e,
                          setDesktopBanner,
                          setDesktopBannerPreview
                        )
                      }
                    />
                  </div>

                  {desktopBannerPreview && (
                    <div className="mb-5 overflow-hidden rounded-2xl border border-gray-200">
                      <img
                        src={desktopBannerPreview}
                        alt="Preview"
                        className="w-full h-52 sm:h-64 object-cover"
                      />
                    </div>
                  )}

                  <div>
                    <label className={labelCls}>
                      Desktop Banner Alt Tag
                    </label>

                    <input
                      type="text"
                      value={desktopBannerAlt}
                      onChange={(e) =>
                        setDesktopBannerAlt(e.target.value)
                      }
                      className={inputCls}
                      placeholder="Describe desktop banner"
                    />
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row justify-end gap-3 mt-8">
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
                  } ${
                    loading
                      ? "opacity-70 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {loading
                    ? "Please wait..."
                    : editId
                    ? "✓ Update Banner"
                    : "+ Add Banner"}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Banner List */}
        <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                Banner List
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Total Banners: {filteredBanners.length}
              </p>
            </div>

            <div className="w-full lg:w-80">
              <input
                type="text"
                placeholder="Search banner..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Sr No.
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Banner Name
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Mobile Banner
                  </th>

                  <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">
                    Desktop Banner
                  </th>

                  <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredBanners.length > 0 ? (
                  filteredBanners.map((banner, index) => (
                    <tr
                      key={banner.id}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="px-5 py-4 text-sm text-gray-700">
                        {index + 1}
                      </td>

                      <td className="px-5 py-4">
                        <h4 className="text-sm font-semibold text-gray-800">
                          {banner.bannerName}
                        </h4>
                      </td>

                      <td className="px-5 py-4">
                        <img
                          src={banner.mobileBanner}
                          alt={banner.mobileBannerAlt}
                          className="w-28 h-20 rounded-xl object-cover border border-gray-200"
                        />
                      </td>

                      <td className="px-5 py-4">
                        <img
                          src={banner.desktopBanner}
                          alt={banner.desktopBannerAlt}
                          className="w-40 h-20 rounded-xl object-cover border border-gray-200"
                        />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEdit(banner)}
                            className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-medium hover:bg-blue-100 transition"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(banner.id)
                            }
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
                      className="px-5 py-16 text-center text-gray-500"
                    >
                      No banners found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout */}
          <div className="lg:hidden p-4 space-y-4">
            {filteredBanners.length > 0 ? (
              filteredBanners.map((banner, index) => (
                <div
                  key={banner.id}
                  className="border border-gray-200 rounded-2xl p-4 bg-white"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">
                        Banner #{index + 1}
                      </p>

                      <h3 className="text-sm font-bold text-gray-800">
                        {banner.bannerName}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Mobile Banner
                      </p>

                      <img
                        src={banner.mobileBanner}
                        alt={banner.mobileBannerAlt}
                        className="w-full h-40 rounded-xl object-cover border border-gray-200"
                      />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-2">
                        Desktop Banner
                      </p>

                      <img
                        src={banner.desktopBanner}
                        alt={banner.desktopBannerAlt}
                        className="w-full h-40 rounded-xl object-cover border border-gray-200"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => handleEdit(banner)}
                      className="w-full px-4 py-2.5 rounded-xl bg-blue-50 text-blue-600 text-sm font-semibold hover:bg-blue-100 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(banner.id)}
                      className="w-full px-4 py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-14 text-center text-gray-500">
                No banners found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerDetails;