import React, { useState, useRef } from "react";
import { toast } from "react-toastify";

const AboutDetails = () => {
  // ── Basic Info State ──────────────────────────────────────────
  const [aboutTitle, setAboutTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");

  // ── Media State ───────────────────────────────────────────────
  const [cardImagePreview, setCardImagePreview] = useState(null);
  const [cardImageFile, setCardImageFile] = useState(null);
  const [imageAlt, setImageAlt] = useState("");
  const [videoFile, setVideoFile] = useState(null);

  const cardImageRef = useRef();
  const videoRef = useRef();

  // ── Vision / Mission / Values State ──────────────────────────
  const [vision, setVision] = useState({
    title: "",
    description: "",
    image: null,
  });

  const [mission, setMission] = useState({
    title: "",
    description: "",
    image: null,
  });

  const [value, setValue] = useState({
    title: "",
    description: "",
    image: null,
  });

  // ── Counter State ─────────────────────────────────────────────
  const [counterTitle, setCounterTitle] = useState("");

  const [counters, setCounters] = useState([
    {
      id: 1,
      value: "",
      subtitle: "",
    },
  ]);

  // ── Footer State ──────────────────────────────────────────────
  const [footerDesc, setFooterDesc] = useState("");

  // ── Image Upload ──────────────────────────────────────────────
  const handleCardImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }

    setCardImageFile(file);

    const reader = new FileReader();

    reader.onload = (event) => {
      setCardImagePreview(event.target.result);
    };

    reader.readAsDataURL(file);

    toast.success("Image uploaded successfully");
  };

  // ── VMV Image Upload ──────────────────────────────────────────
  const handleVMVImage = (setter, e) => {
    const file = e.target.files[0];

    if (!file) return;

    setter((prev) => ({
      ...prev,
      image: file,
    }));

    toast.success("Image selected");
  };

  // ── Counter Functions ─────────────────────────────────────────
  const addCounter = () => {
    setCounters((prev) => [
      ...prev,
      {
        id: Date.now(),
        value: "",
        subtitle: "",
      },
    ]);

    toast.success("Counter added");
  };

  const deleteCounter = (id) => {
    setCounters((prev) => prev.filter((item) => item.id !== id));

    toast.success("Counter removed");
  };

  const updateCounter = (id, field, value) => {
    setCounters((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  };

  // ── Submit ────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!aboutTitle.trim()) {
      toast.error("Please enter an about title");
      return;
    }

    const payload = {
      aboutTitle,
      subtitle,
      description,
      cardImageFile,
      imageAlt,
      videoFile,
      vision,
      mission,
      value,
      counterTitle,
      counters,
      footerDesc,
    };

    console.log("Payload:", payload);

    toast.success("About details saved successfully");
  };

  // ── Tailwind Classes ──────────────────────────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

  const textareaCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition resize-none";

  const fileCls =
    "w-full text-sm text-gray-500 border border-dashed border-gray-300 rounded-2xl bg-gray-50 file:mr-4 file:border-0 file:bg-blue-50 file:px-4 file:py-3 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer";

  const labelCls =
    "block text-sm font-semibold text-gray-700 mb-2";

  const sectionCls =
    "bg-gray-50 border border-gray-200 rounded-3xl p-5 md:p-7 shadow-sm";

  const cardCls =
    "bg-white border border-gray-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition";

  return (
    <div className="min-h-screen bg-gray-100 from-gray-100  to-gray-100 px-3 sm:px-5 py-6 md:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Card */}
        <div className="border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden mb-6">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
              About Us Management
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Manage your about section content, counters, mission and media
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-4 sm:p-6 md:p-10 space-y-6"
          >
            {/* Basic Information */}
            <div className={sectionCls}>
            

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className={labelCls}>
                    About Title{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    className={inputCls}
                    placeholder="Enter about title"
                    value={aboutTitle}
                    onChange={(e) => setAboutTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelCls}>Subtitle</label>

                  <input
                    type="text"
                    className={inputCls}
                    placeholder="Enter subtitle"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Description</label>

                <textarea
                  rows={5}
                  className={textareaCls}
                  value={description}
                  maxLength={400}
                  placeholder="Write detailed company description..."
                  onChange={(e) => setDescription(e.target.value)}
                />

                <div className="flex justify-end mt-2">
                  <span className="text-xs text-gray-400">
                    {description.length}/400
                  </span>
                </div>
              </div>
            </div>

            {/* Media */}
            <div className={sectionCls}>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  🖼️ Media Upload
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Upload company image and video
                </p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Image */}
                <div className={cardCls}>
                  <label className={labelCls}>Upload Card Image</label>

                  <input
                    ref={cardImageRef}
                    type="file"
                    accept="image/*"
                    className={fileCls}
                    onChange={handleCardImage}
                  />

                  {cardImagePreview && (
                    <div className="mt-5 overflow-hidden rounded-2xl border border-gray-200">
                      <img
                        src={cardImagePreview}
                        alt="Preview"
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Video + Alt */}
                <div className={cardCls}>
                  <div className="mb-5">
                    <label className={labelCls}>Image Alt Tag</label>

                    <input
                      type="text"
                      className={inputCls}
                      value={imageAlt}
                      placeholder="Describe image"
                      onChange={(e) => setImageAlt(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className={labelCls}>Upload Video</label>

                    <input
                      ref={videoRef}
                      type="file"
                      accept="video/*"
                      className={fileCls}
                      onChange={(e) => {
                        setVideoFile(e.target.files[0] || null);

                        if (e.target.files[0]) {
                          toast.success("Video uploaded");
                        }
                      }}
                    />

                    {videoFile && (
                      <div className="mt-4 bg-green-50 border border-green-200 rounded-2xl px-4 py-3 text-sm text-green-700">
                        📹 {videoFile.name}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Vision Mission Values */}
            <div className={sectionCls}>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  🎯 Vision, Mission & Values
                </h2>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {[
                  {
                    title: "Vision",
                    emoji: "👁️",
                    color: "blue",
                    state: vision,
                    setter: setVision,
                  },
                  {
                    title: "Mission",
                    emoji: "🚀",
                    color: "green",
                    state: mission,
                    setter: setMission,
                  },
                  {
                    title: "Values",
                    emoji: "💎",
                    color: "amber",
                    state: value,
                    setter: setValue,
                  },
                ].map((item, index) => (
                  <div key={index} className={cardCls}>
                    <h3
                      className={`text-lg font-bold text-${item.color}-600 mb-5`}
                    >
                      {item.emoji} {item.title}
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className={labelCls}>Title</label>

                        <input
                          type="text"
                          className={inputCls}
                          value={item.state.title}
                          onChange={(e) =>
                            item.setter((prev) => ({
                              ...prev,
                              title: e.target.value,
                            }))
                          }
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Image</label>

                        <input
                          type="file"
                          accept="image/*"
                          className={fileCls}
                          onChange={(e) =>
                            handleVMVImage(item.setter, e)
                          }
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Description</label>

                        <textarea
                          rows={4}
                          className={textareaCls}
                          value={item.state.description}
                          onChange={(e) =>
                            item.setter((prev) => ({
                              ...prev,
                              description: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Counter Section */}
            <div className={sectionCls}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    📊 Counter Section
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Add achievement counters
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addCounter}
                  className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
                >
                  + Add Counter
                </button>
              </div>

              <div className="mb-6">
                <label className={labelCls}>
                  Counter Section Title
                </label>

                <input
                  type="text"
                  className={inputCls}
                  placeholder="Enter section title"
                  value={counterTitle}
                  onChange={(e) => setCounterTitle(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                {counters.map((counter, index) => (
                  <div
                    key={counter.id}
                    className="bg-white border border-gray-200 rounded-3xl p-5"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-sm font-semibold text-blue-600">
                        Counter {index + 1}
                      </div>

                      {counters.length > 1 && (
                        <button
                          type="button"
                          onClick={() => deleteCounter(counter.id)}
                          className="px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-sm font-medium transition"
                        >
                          Delete
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Value</label>

                        <input
                          type="text"
                          className={inputCls}
                          placeholder="e.g. 10+"
                          value={counter.value}
                          onChange={(e) =>
                            updateCounter(
                              counter.id,
                              "value",
                              e.target.value
                            )
                          }
                        />
                      </div>

                      <div>
                        <label className={labelCls}>Subtitle</label>

                        <input
                          type="text"
                          className={inputCls}
                          placeholder="e.g. Years Experience"
                          value={counter.subtitle}
                          onChange={(e) =>
                            updateCounter(
                              counter.id,
                              "subtitle",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Description */}
            <div className={sectionCls}>
              <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">
                  📄 Footer Description
                </h2>
              </div>

              <textarea
                rows={4}
                className={textareaCls}
                value={footerDesc}
                maxLength={200}
                placeholder="Write footer description..."
                onChange={(e) => setFooterDesc(e.target.value)}
              />

              <div className="flex justify-end mt-2">
                <span className="text-xs text-gray-400">
                  {footerDesc.length}/200
                </span>
              </div>
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row justify-end gap-4">
              <button
                type="button"
                className="px-8 py-3 rounded-2xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-semibold transition"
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

export default AboutDetails;