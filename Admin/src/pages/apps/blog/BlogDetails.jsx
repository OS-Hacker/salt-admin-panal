import React, { useState, useRef } from "react";
import { toast } from "react-toastify";

const emptyForm = () => ({
  id: Date.now(),
  blogTitle: "",
  blogCardImage: null,
  blogCardImagePreview: null,
  blogDescription: "",
  date: "",
});

const BlogDetails = () => {
  const [blogs, setBlogs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const fileRef = useRef();

  // ── Filtered list ─────────────────────────────────────────────
  const filteredBlogs = blogs.filter((b) =>
    b.blogTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.blogDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.date.includes(searchQuery)
  );

  // ── Modal Controls ────────────────────────────────────────────
  const openAdd = () => {
    setForm(emptyForm());
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (blog) => {
    setForm({ ...blog });
    setEditingId(blog.id);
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
        blogCardImage: file,
        blogCardImagePreview: ev.target.result,
      }));
    reader.readAsDataURL(file);
    toast.success("Blog card image selected");
  };

  // ── Save ──────────────────────────────────────────────────────
  const handleSave = () => {
    if (!form.blogTitle.trim()) {
      toast.error("Blog Title is required");
      return;
    }
    if (!form.blogCardImage && !form.blogCardImagePreview) {
      toast.error("Blog Card Image is required");
      return;
    }
    if (!form.blogDescription.trim()) {
      toast.error("Blog Description is required");
      return;
    }

    if (editingId) {
      setBlogs((prev) =>
        prev.map((b) => (b.id === editingId ? { ...form } : b))
      );
      toast.success("Blog updated successfully");
    } else {
      setBlogs((prev) => [...prev, { ...form, id: Date.now() }]);
      toast.success("Blog added successfully");
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    toast.success("Blog removed");
  };

  // ── Strip HTML for preview ────────────────────────────────────
  const stripHtml = (html) => html.replace(/<[^>]*>/g, "");

  // ── Shared class strings ──────────────────────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition";

  const labelCls = "block text-sm font-semibold text-gray-700 mb-2";

  const fileCls =
    "w-full text-sm text-gray-500 border border-dashed border-gray-300 rounded-2xl bg-gray-50 file:mr-4 file:border-0 file:bg-blue-50 file:px-4 file:py-3 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer";

  // ── Simple Rich Text Toolbar ──────────────────────────────────
  const editorRef = useRef();

  const execCmd = (cmd, value = null) => {
    document.execCommand(cmd, false, value);
    editorRef.current?.focus();
    setForm((prev) => ({
      ...prev,
      blogDescription: editorRef.current?.innerHTML || "",
    }));
  };

  const toolbarBtn =
    "px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 text-xs font-semibold transition";

  return (
    <div className="min-h-screen bg-gray-100 px-3 sm:px-5 py-6 md:py-10">
      <div className="max-w-7xl mx-auto">

        {/* Main Card */}
        <div className="border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden mb-6">

          {/* Header */}
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                📝 Blog Details
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Manage blog posts displayed on your site
              </p>
            </div>
            <button
              onClick={openAdd}
              className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition shadow-md shadow-blue-100 whitespace-nowrap"
            >
              + Add Blog
            </button>
          </div>

          {/* Search Bar */}
          <div className="px-4 sm:px-6 py-4 border-b border-gray-100 bg-white">
            <div className="relative max-w-sm">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-base">
                
              </span>
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg leading-none"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Table / Empty State */}
          <div className="p-4 sm:p-6 md:p-8">
            {blogs.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <div className="text-5xl mb-4">📝</div>
                <p className="text-lg font-semibold text-gray-500">
                  No blogs added yet
                </p>
                <p className="text-sm mt-1">
                  Click "+ Add Blog" to get started
                </p>
              </div>
            ) : filteredBlogs.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-base font-semibold text-gray-500">
                  No results for "{searchQuery}"
                </p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-3 text-sm text-blue-500 hover:underline"
                >
                  Clear search
                </button>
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
                        Blog Title
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Blog Card Image
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700 max-w-[200px]">
                        Blog Description
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700">
                        Date
                      </th>
                      <th className="px-4 py-4 font-bold text-gray-700 text-center">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {filteredBlogs.map((blog, index) => (
                      <tr
                        key={blog.id}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="px-4 py-4 text-gray-500 font-medium">
                          {index + 1}
                        </td>
                        <td className="px-4 py-4 font-semibold text-gray-800 max-w-[150px]">
                          <span className="line-clamp-2">{blog.blogTitle}</span>
                        </td>
                        <td className="px-4 py-4">
                          {blog.blogCardImagePreview ? (
                            <div>
                              <img
                                src={blog.blogCardImagePreview}
                                alt={blog.blogTitle}
                                className="h-12 w-auto max-w-[160px] object-cover rounded-xl border border-gray-100 bg-gray-50"
                              />
                              <p className="text-[10px] text-gray-400 mt-1">
                                {RECOMMENDED_IMAGE_SIZE}
                              </p>
                            </div>
                          ) : (
                            <span className="text-gray-400 italic text-xs">
                              No image
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-gray-600 max-w-[200px]">
                          <p className="line-clamp-2 text-xs leading-relaxed">
                            {stripHtml(blog.blogDescription) || (
                              <span className="text-gray-400 italic">—</span>
                            )}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-gray-600 whitespace-nowrap">
                          {blog.date || (
                            <span className="text-gray-400 italic">—</span>
                          )}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEdit(blog)}
                              className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-semibold transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(blog.id)}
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
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

            {/* Modal Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex items-center justify-between flex-shrink-0">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingId ? "✏️ Edit Blog" : "➕ Add New Blog"}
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

              {/* Blog Title */}
              <div>
                <label className={labelCls}>
                  Blog Title
                </label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Enter blog title"
                  value={form.blogTitle}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, blogTitle: e.target.value }))
                  }
                />
              </div>

              {/* Blog Card Image */}
              <div>
                <label className={labelCls}>
                  Blog Card Image <span className="text-red-500">*</span>
                </label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className={fileCls}
                  onChange={handleImageChange}
                />
                {form.blogCardImagePreview && (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                    <img
                      src={form.blogCardImagePreview}
                      alt="Preview"
                      className="w-full h-40 object-cover"
                    />
                    <div className="px-4 py-2 text-xs text-gray-500 border-t border-gray-100">
                      📎 {form.blogCardImage?.name}
                    </div>
                  </div>
                )}
              </div>

              {/* Blog Description — Rich Text Editor */}
              <div>
                <label className={labelCls}>
                  Blog Description <span className="text-red-500">*</span>
                </label>
                {/* Toolbar */}
                <div className="flex flex-wrap gap-1.5 px-3 py-2.5 bg-gray-50 border border-gray-300 border-b-0 rounded-t-2xl">
                  <button className={toolbarBtn} onClick={() => execCmd("bold")} title="Bold">
                    <strong>B</strong>
                  </button>
                  <button className={toolbarBtn} onClick={() => execCmd("italic")} title="Italic">
                    <em>I</em>
                  </button>
                  <button className={toolbarBtn} onClick={() => execCmd("underline")} title="Underline">
                    <u>U</u>
                  </button>
                  <div className="w-px bg-gray-200 mx-0.5" />
                  <button className={toolbarBtn} onClick={() => execCmd("insertUnorderedList")} title="Bullet List">
                    • List
                  </button>
                  <button className={toolbarBtn} onClick={() => execCmd("insertOrderedList")} title="Numbered List">
                    1. List
                  </button>
                  <div className="w-px bg-gray-200 mx-0.5" />
                  <button className={toolbarBtn} onClick={() => execCmd("justifyLeft")} title="Align Left">
                    ⬅
                  </button>
                  <button className={toolbarBtn} onClick={() => execCmd("justifyCenter")} title="Align Center">
                    ☰
                  </button>
                  <button className={toolbarBtn} onClick={() => execCmd("justifyRight")} title="Align Right">
                    ➡
                  </button>
                  <div className="w-px bg-gray-200 mx-0.5" />
                  <button className={toolbarBtn} onClick={() => execCmd("undo")} title="Undo">
                    ↩
                  </button>
                  <button className={toolbarBtn} onClick={() => execCmd("redo")} title="Redo">
                    ↪
                  </button>
                </div>
                {/* Editable area */}
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={() =>
                    setForm((prev) => ({
                      ...prev,
                      blogDescription: editorRef.current?.innerHTML || "",
                    }))
                  }
                  className="w-full min-h-[140px] px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-b-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                  style={{ lineHeight: "1.7" }}
                  data-placeholder="Write your blog content here..."
                  dangerouslySetInnerHTML={
                    editingId ? { __html: form.blogDescription } : undefined
                  }
                />
                <style>{`
                  [contenteditable]:empty:before {
                    content: attr(data-placeholder);
                    color: #9ca3af;
                    pointer-events: none;
                  }
                `}</style>
              </div>

              {/* Date */}
              <div>
                <label className={labelCls}>Date</label>
                <input
                  type="date"
                  className={inputCls}
                  value={form.date}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, date: e.target.value }))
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
                ✓ {editingId ? "Update Blog" : "Save Blog"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogDetails;
