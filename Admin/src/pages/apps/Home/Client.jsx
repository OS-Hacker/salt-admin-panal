import React, { useState, useRef } from "react";
import { toast } from "react-toastify";

const RECOMMENDED_SIZE = "200 × 80 px (PNG/WebP, transparent background)";

const emptyClient = () => ({
  id: Date.now(),
  clientName: "",
  logo: null,
  logoPreview: null,
  altTag: "",
});

const Client = () => {
  const [clients, setClients] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const fileRef = useRef();

  // ── Helpers ──────────────────────────────────────────────────
  const openAdd = () => {
    setForm(emptyClient());
    setEditingId(null);
    setShowAddModal(true);
  };

  const openEdit = (client) => {
    setForm({ ...client });
    setEditingId(client.id);
    setShowAddModal(true);
  };

  const closeModal = () => {
    setShowAddModal(false);
    setForm(null);
    setEditingId(null);
  };

  const handleLogoChange = (e) => {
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
        logo: file,
        logoPreview: ev.target.result,
      }));
    reader.readAsDataURL(file);
    toast.success("Logo selected");
  };

  const handleSave = () => {
    if (!form.clientName.trim()) {
      toast.error("Client Name is required");
      return;
    }
    if (!form.logo && !form.logoPreview) {
      toast.error("Logo is required");
      return;
    }
    if (editingId) {
      setClients((prev) =>
        prev.map((c) => (c.id === editingId ? { ...form } : c)),
      );
      toast.success("Client updated successfully");
    } else {
      setClients((prev) => [...prev, { ...form, id: Date.now() }]);
      toast.success("Client added successfully");
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
    toast.success("Client removed");
  };

  // ── Shared class strings (matches saved UI style) ────────────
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
                🤝 Our Clients
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage client logos and information displayed on your site
              </p>
            </div>
            <button
              onClick={openAdd}
              className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition shadow-md shadow-blue-100 whitespace-nowrap"
            >
              + Add Client
            </button>
          </div>

          {/* Table */}
          <div className="p-4 sm:p-6 md:p-8">
            {clients.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <div className="text-5xl mb-4">🤝</div>
                <p className="text-lg font-semibold text-gray-500">
                  No clients added yet
                </p>
                <p className="text-sm mt-1">
                  Click "+ Add Client" to get started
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
                        Client Name
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Logo
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Alt Tag
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {clients.map((client, index) => (
                      <tr
                        key={client.id}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="px-4 py-4 text-gray-500 font-medium">
                          {index + 1}
                        </td>
                        <td className="px-4 py-4 font-semibold text-gray-800">
                          {client.clientName || (
                            <span className="text-gray-400 italic">—</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          {client.logoPreview ? (
                            <img
                              src={client.logoPreview}
                              alt={client.altTag || client.clientName}
                              className="h-10 w-auto max-w-[120px] object-contain rounded-lg border border-gray-100 bg-gray-50 p-1"
                            />
                          ) : (
                            <span className="text-gray-400 italic text-xs">
                              No logo
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-gray-600">
                          {client.altTag || (
                            <span className="text-gray-400 italic">—</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEdit(client)}
                              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-semibold transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(client.id)}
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

      {/* ── Add / Edit Modal ─────────────────────────────────── */}
      {showAddModal && form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeModal}
          />

          {/* Modal */}
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? "✏️ Edit Client" : "➕ Add New Client"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Fill in the details below
                </p>
              </div>
              <button
                onClick={closeModal}
                className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition text-lg font-bold"
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-6 space-y-5">
              {/* Client Name */}
              <div>
                <label className={labelCls}>
                  Client Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Enter client name"
                  value={form.clientName}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      clientName: e.target.value,
                    }))
                  }
                />
              </div>

              {/* Logo Upload */}
              <div>
                <label className={labelCls}>
                  Logo <span className="text-red-500">*</span>
                </label>
                <p className="text-xs text-gray-400 mb-2">
                  Recommended size: {RECOMMENDED_SIZE}
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className={fileCls}
                  onChange={handleLogoChange}
                />
                {form.logoPreview && (
                  <div className="mt-4 flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3">
                    <img
                      src={form.logoPreview}
                      alt="Preview"
                      className="h-12 w-auto max-w-[120px] object-contain rounded-lg"
                    />
                    <div className="text-xs text-gray-500">
                      <div className="font-semibold text-gray-700 mb-0.5">
                        Preview
                      </div>
                      {form.logo?.name}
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
                  placeholder="e.g. Company Logo"
                  value={form.altTag}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, altTag: e.target.value }))
                  }
                />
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
                ✓ {editingId ? "Update Client" : "Save Client"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Client;
