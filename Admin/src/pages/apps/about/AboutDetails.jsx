import React, { useState, useRef } from "react";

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
  const [vision, setVision] = useState({ title: "", description: "", image: null });
  const [mission, setMission] = useState({ title: "", description: "", image: null });
  const [value, setValue] = useState({ title: "", description: "", image: null });

  // ── Counters State ────────────────────────────────────────────
  const [counters, setCounters] = useState([
    { id: 1, title: "", value: "", subtitle: "" },
    { id: 2, title: "", value: "", subtitle: "" },
    { id: 3, title: "", value: "", subtitle: "" },
  ]);

  // ── Footer State ──────────────────────────────────────────────
  const [footerDesc, setFooterDesc] = useState("");

  // ── Toast State ───────────────────────────────────────────────
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  // ── Helpers ───────────────────────────────────────────────────
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  const handleCardImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCardImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setCardImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleVMVImage = (setter, e) => {
    const file = e.target.files[0];
    if (!file) return;
    setter((prev) => ({ ...prev, image: file }));
  };

  // ── Counters ──────────────────────────────────────────────────
  const addCounter = () => {
    setCounters((prev) => [
      ...prev,
      { id: Date.now(), title: "", value: "", subtitle: "" },
    ]);
  };

  const deleteCounter = (id) => {
    setCounters((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCounter = (id, field, val) => {
    setCounters((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: val } : c))
    );
  };

  // ── Submit ────────────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!aboutTitle.trim()) {
      showToast("Please enter an about title.", "error");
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
      counters,
      footerDesc,
    };

    console.log("Form Payload:", payload);
    showToast("Details saved successfully!");
  };

  // ── Reusable Tailwind Classes ─────────────────────────────────
  const inputCls =
    "w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition";

  const textareaCls =
    "w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-y leading-relaxed";

  const fileCls =
    "w-full px-3 py-2 text-sm text-gray-500 bg-gray-50 border border-dashed border-gray-300 rounded-lg cursor-pointer";

  const labelCls =
    "block text-xs font-semibold text-gray-600 mb-1.5 tracking-wide";

  const sectionCls =
    "bg-gray-50 border border-gray-200 rounded-xl p-5 mb-5";

  return (
    <div className="w-full min-h-screen bg-gray-100 px-4 py-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

        {/* ── Page Header ── */}
        <div className="mb-4 text-center">
          <h1 className="text-xl font-bold text-gray-900 mb-1">About Us Details</h1>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* ── Section 1: Basic Information ── */}
          <div className={sectionCls}>
            <div className="mb-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
                <span>📝</span> Basic Information
              </p>
              <p className="text-xs text-gray-400">Main headline and description for the about page</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelCls}>
                  About Title <span className="text-red-500">*</span>
                </label>
                <input
                  className={inputCls}
                  type="text"
                  placeholder="e.g. Who we are"
                  value={aboutTitle}
                  onChange={(e) => setAboutTitle(e.target.value)}
                />
              </div>
              <div>
                <label className={labelCls}>Subtitle</label>
                <input
                  className={inputCls}
                  type="text"
                  placeholder="e.g. Building the future together"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Description</label>
              <textarea
                className={textareaCls}
                rows={4}
                placeholder="Write a compelling description of your company..."
                value={description}
                maxLength={400}
                onChange={(e) => setDescription(e.target.value)}
              />
              <p className="text-xs text-gray-400 text-right mt-1">{description.length} / 400</p>
            </div>
          </div>

          {/* ── Section 2: Media ── */}
          <div className={sectionCls}>
            <div className="mb-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
                <span>🖼️</span> Media
              </p>
              <p className="text-xs text-gray-400">Upload images and video for the about page</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Card Image</label>
                <input
                  ref={cardImageRef}
                  className={fileCls}
                  type="file"
                  accept="image/*"
                  onChange={handleCardImage}
                />
                {cardImagePreview && (
                  <div className="mt-2 rounded-lg overflow-hidden border border-gray-200">
                    <img
                      src={cardImagePreview}
                      alt="Preview"
                      className="w-full max-h-36 object-cover block"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className={labelCls}>Image Alt Tag</label>
                <input
                  className={inputCls}
                  type="text"
                  placeholder="Describe the image for accessibility"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                />
                <div className="mt-3.5">
                  <label className={labelCls}>Upload Video</label>
                  <input
                    ref={videoRef}
                    className={fileCls}
                    type="file"
                    accept="video/*"
                    onChange={(e) => setVideoFile(e.target.files[0] || null)}
                  />
                  {videoFile && (
                    <p className="text-xs text-gray-500 mt-1.5">📹 {videoFile.name}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── Section 3: Vision / Mission / Values ── */}
          <div className={sectionCls}>
            <div className="mb-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
                <span>🎯</span> Vision, Mission & Values
              </p>
              <p className="text-xs text-gray-400">Define the core pillars of your organization</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Vision */}
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 mb-3">
                  👁️ Vision
                </p>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className={labelCls}>Title</label>
                    <input
                      className={inputCls}
                      type="text"
                      placeholder="Vision title"
                      value={vision.title}
                      onChange={(e) => setVision((v) => ({ ...v, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Icon / Image</label>
                    <input
                      className={fileCls}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleVMVImage(setVision, e)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Description</label>
                    <textarea
                      className={textareaCls}
                      rows={3}
                      placeholder="Describe your long-term vision..."
                      value={vision.description}
                      onChange={(e) => setVision((v) => ({ ...v, description: e.target.value }))}
                    />
                  </div>
                </div>
              </div>

              {/* Mission */}
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-green-600 mb-3">
                  🚀 Mission
                </p>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className={labelCls}>Title</label>
                    <input
                      className={inputCls}
                      type="text"
                      placeholder="Mission title"
                      value={mission.title}
                      onChange={(e) => setMission((m) => ({ ...m, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Icon / Image</label>
                    <input
                      className={fileCls}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleVMVImage(setMission, e)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Description</label>
                    <textarea
                      className={textareaCls}
                      rows={3}
                      placeholder="Describe your core mission..."
                      value={mission.description}
                      onChange={(e) => setMission((m) => ({ ...m, description: e.target.value }))}
                    />
                  </div>
                </div>
              </div>

              {/* Values */}
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-amber-600 mb-3">
                  💎 Values
                </p>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className={labelCls}>Title</label>
                    <input
                      className={inputCls}
                      type="text"
                      placeholder="Values title"
                      value={value.title}
                      onChange={(e) => setValue((v) => ({ ...v, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Icon / Image</label>
                    <input
                      className={fileCls}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleVMVImage(setValue, e)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Description</label>
                    <textarea
                      className={textareaCls}
                      rows={3}
                      placeholder="Describe your core values..."
                      value={value.description}
                      onChange={(e) => setValue((v) => ({ ...v, description: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Section 4: Counter Section ── */}
          <div className={sectionCls}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
                  <span>📊</span> Counter Section
                </p>
                <p className="text-xs text-gray-400">Add stats and milestones to showcase your impact</p>
              </div>
              <button
                type="button"
                onClick={addCounter}
                className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 px-3.5 py-2 rounded-lg hover:bg-blue-100 transition"
              >
                + Add Counter
              </button>
            </div>

            {counters.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                No counters yet — click "+ Add Counter" to get started.
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {counters.map((counter, index) => (
                  <div
                    key={counter.id}
                    className="bg-white border border-gray-200 rounded-xl px-4 py-3.5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                        Counter {index + 1}
                      </span>
                      {counters.length > 1 && (
                        <button
                          type="button"
                          onClick={() => deleteCounter(counter.id)}
                          className="text-xs font-medium text-red-600 bg-red-50 px-3 py-1 rounded-md hover:bg-red-100 transition"
                        >
                          🗑 Delete
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className={labelCls}>Title</label>
                        <input
                          className={inputCls}
                          type="text"
                          placeholder="e.g. Years of experience"
                          value={counter.title}
                          onChange={(e) => updateCounter(counter.id, "title", e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Value</label>
                        <input
                          className={inputCls}
                          type="text"
                          placeholder="e.g. 10+"
                          value={counter.value}
                          onChange={(e) => updateCounter(counter.id, "value", e.target.value)}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Subtitle</label>
                        <input
                          className={inputCls}
                          type="text"
                          placeholder="e.g. and counting"
                          value={counter.subtitle}
                          onChange={(e) => updateCounter(counter.id, "subtitle", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Section 5: Footer Description ── */}
          <div className={sectionCls}>
            <div className="mb-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-0.5">
                <span>📄</span> Footer Description
              </p>
              <p className="text-xs text-gray-400">A short tagline shown at the bottom of the about page</p>
            </div>
            <textarea
              className={textareaCls}
              rows={3}
              placeholder="e.g. Trusted by 10,000+ customers worldwide since 2010."
              value={footerDesc}
              maxLength={200}
              onChange={(e) => setFooterDesc(e.target.value)}
            />
            <p className="text-xs text-gray-400 text-right mt-1">{footerDesc.length} / 200</p>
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

export default AboutDetails;