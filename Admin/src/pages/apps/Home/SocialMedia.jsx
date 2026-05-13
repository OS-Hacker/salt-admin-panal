import React, { useState, useRef } from "react";
import { toast } from "react-toastify";

const SOCIAL_ICON_OPTIONS = [
  { label: "Facebook", value: "facebook", emoji: "📘" },
  { label: "Instagram", value: "instagram", emoji: "📸" },
  { label: "Twitter / X", value: "twitter", emoji: "🐦" },
  { label: "LinkedIn", value: "linkedin", emoji: "💼" },
  { label: "YouTube", value: "youtube", emoji: "▶️" },
  { label: "Pinterest", value: "pinterest", emoji: "📌" },
  { label: "TikTok", value: "tiktok", emoji: "🎵" },
  { label: "WhatsApp", value: "whatsapp", emoji: "💬" },
  { label: "Telegram", value: "telegram", emoji: "✈️" },
  { label: "Other", value: "other", emoji: "🔗" },
];

const emptyForm = () => ({
  id: Date.now(),
  socialMediaName: "",
  socialMediaLink: "",
  socialMediaIcon: "",
});

const SocialMedia = () => {
  const [entries, setEntries] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // ── Modal Controls ────────────────────────────────────────────
  const openAdd = () => {
    setForm(emptyForm());
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (entry) => {
    setForm({ ...entry });
    setEditingId(entry.id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setForm(null);
    setEditingId(null);
  };

  // ── Save ──────────────────────────────────────────────────────
  const handleSave = () => {
    if (!form.socialMediaName.trim()) {
      toast.error("Social Media Name is required");
      return;
    }
    if (!form.socialMediaLink.trim()) {
      toast.error("Social Media Link is required");
      return;
    }

    // Basic URL validation
    try {
      new URL(form.socialMediaLink);
    } catch {
      toast.error("Please enter a valid URL (e.g. https://...)");
      return;
    }

    if (editingId) {
      setEntries((prev) =>
        prev.map((e) => (e.id === editingId ? { ...form } : e)),
      );
      toast.success("Social media updated successfully");
    } else {
      setEntries((prev) => [...prev, { ...form, id: Date.now() }]);
      toast.success("Social media added successfully");
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    toast.success("Entry removed");
  };

  // ── Get icon emoji for display ────────────────────────────────
  const getIconEmoji = (value) =>
    SOCIAL_ICON_OPTIONS.find((o) => o.value === value)?.emoji || "🔗";

  // ── Shared class strings (saved UI style) ─────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

  const labelCls = "block text-sm font-semibold text-gray-700 mb-2";

  const selectCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition appearance-none cursor-pointer";

  return (
    <div className="min-h-screen bg-gray-100 px-3 sm:px-5 py-6 md:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Card */}
        <div className="border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden mb-6">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                📱 Social Media
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage your social media links and icons
              </p>
            </div>
            <button
              onClick={openAdd}
              className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition shadow-md shadow-blue-100 whitespace-nowrap"
            >
              + Add Social Media
            </button>
          </div>

          {/* Table / Empty State */}
          <div className="p-4 sm:p-6 md:p-8">
            {entries.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <div className="text-5xl mb-4">📱</div>
                <p className="text-lg font-semibold text-gray-500">
                  No social media links added yet
                </p>
                <p className="text-sm mt-1">
                  Click "+ Add Social Media" to get started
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
                        Social Media Name
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Social Media Link
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Icon
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {entries.map((entry, index) => (
                      <tr
                        key={entry.id}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="px-4 py-4 text-gray-500 font-medium">
                          {index + 1}
                        </td>
                        <td className="px-4 py-4 font-semibold text-gray-800">
                          {entry.socialMediaName}
                        </td>
                        <td className="px-4 py-4 max-w-[220px]">
                          <a
                            href={entry.socialMediaLink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 hover:underline truncate block"
                            title={entry.socialMediaLink}
                          >
                            {entry.socialMediaLink}
                          </a>
                        </td>
                        <td className="px-4 py-4">
                          {entry.socialMediaIcon ? (
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold">
                              <span className="text-base">
                                {getIconEmoji(entry.socialMediaIcon)}
                              </span>
                              {
                                SOCIAL_ICON_OPTIONS.find(
                                  (o) => o.value === entry.socialMediaIcon,
                                )?.label
                              }
                            </span>
                          ) : (
                            <span className="text-gray-400 italic text-xs">
                              —
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEdit(entry)}
                              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-semibold transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(entry.id)}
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
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? "✏️ Edit Social Media" : "➕ Add Social Media"}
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

            {/* Modal Body */}
            <div className="px-6 py-6 space-y-5">
              {/* Social Media Name */}
              <div>
                <label className={labelCls}>
                  Social Media Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Facebook"
                  value={form.socialMediaName}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      socialMediaName: e.target.value,
                    }))
                  }
                />
              </div>

              {/* Social Media Link */}
              <div>
                <label className={labelCls}>
                  Social Media Link <span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  className={inputCls}
                  placeholder="https://www.facebook.com/yourpage"
                  value={form.socialMediaLink}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      socialMediaLink: e.target.value,
                    }))
                  }
                />
              </div>

              {/* Social Media Icon */}
              <div>
                <label className={labelCls}>Social Media Icon</label>
                <div className="relative">
                  <select
                    className={selectCls}
                    value={form.socialMediaIcon}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        socialMediaIcon: e.target.value,
                      }))
                    }
                  >
                    <option value="">— Select an icon —</option>
                    {SOCIAL_ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.emoji} {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                    ▼
                  </div>
                </div>

                {/* Icon Preview */}
                {form.socialMediaIcon && (
                  <div className="mt-3 flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-2xl px-4 py-3">
                    <span className="text-2xl">
                      {getIconEmoji(form.socialMediaIcon)}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-blue-700">
                        Selected Icon
                      </p>
                      <p className="text-xs text-blue-500">
                        {
                          SOCIAL_ICON_OPTIONS.find(
                            (o) => o.value === form.socialMediaIcon,
                          )?.label
                        }
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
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
                ✓ {editingId ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialMedia;
