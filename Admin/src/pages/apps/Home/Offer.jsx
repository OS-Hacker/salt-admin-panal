import React, { useState } from "react";
import { toast } from "react-toastify";

const Offer = () => {
  // ── State ───────────────────────────────────────────────
  const [offerText, setOfferText] = useState("");

  // ── Submit ──────────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!offerText.trim()) {
      toast.error("Please enter offer text");
      return;
    }

    const payload = {
      offerText,
    };

    console.log("Offer Payload:", payload);

    toast.success("Offer updated successfully");
  };

  // ── Reset ───────────────────────────────────────────────
  const handleReset = () => {
    setOfferText("");

    toast.info("Form reset successfully");
  };

  // ── Reusable Classes ────────────────────────────────────
  const inputCls =
    "w-full px-4 py-3 text-sm text-gray-700 bg-white border border-gray-300 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition resize-none";

  const labelCls = "block text-sm font-semibold text-gray-700 mb-2";

  const sectionCls =
    "bg-gray-50 border border-gray-200 rounded-3xl p-5 md:p-7 shadow-sm";

  return (
    <div className="min-h-screen bg-gray-100 px-3 sm:px-5 py-6 md:py-10">
      <div className="max-w-7xl mx-auto">
        {/* Main Card */}
        <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="px-4 sm:px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              🎉 Discount Offer (Marquee Line)
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Manage your website discount marquee text
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="p-4 sm:p-6 md:p-10 space-y-6"
          >
              {/* Textarea */}
              <div className="">
                <label className={labelCls}>
                  Offer Text <span className="text-red-500">*</span>
                </label>

                <textarea
                  rows={5}
                  className={inputCls}
                  placeholder="Enter marquee discount offer text..."
                  value={offerText}
                  onChange={(e) => setOfferText(e.target.value)}
                />
              </div>

              {/* Preview */}
              {offerText && (
                <div className="mt-6 bg-gradient-to-r from-blue-50 to-blue-100 px-5 py-4 rounded-2xl overflow-hidden">
                  <marquee
                    behavior="scroll"
                    direction="left"
                    scrollamount="6"
                    className="font-semibold text-sm sm:text-base"
                  >
                    🔥 {offerText}
                  </marquee>
                </div>
              )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-8 py-3 rounded-2xl border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-50 transition hover:scale-[1.02] active:scale-[0.98]"
              >
                Reset
              </button>

              <button
                type="submit"
                className="px-8 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg shadow-green-200 transition hover:scale-[1.02] active:scale-[0.98]"
              >
                ✓ Save Offer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Offer;
