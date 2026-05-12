import React, { useState } from "react";

interface CounterItem {
  id: number;
  title: string;
  subtitle: string;
  value: string;
}

const AboutDetails: React.FC = () => {
  const [counters, setCounters] = useState<CounterItem[]>([
    {
      id: 1,
      title: "",
      subtitle: "",
      value: "",
    },
  ]);

  const handleCounterChange = (
    id: number,
    field: keyof CounterItem,
    value: string
  ) => {
    setCounters((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addCounter = () => {
    setCounters((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: "",
        subtitle: "",
        value: "",
      },
    ]);
  };

  const deleteCounter = (id: number) => {
    setCounters((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log({
      counters,
    });
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-md p-5 md:p-8">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            About Us Details
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Manage about page content from here
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* About Title */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                About Title
              </label>
              <input
                type="text"
                placeholder="Enter about title"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Subtitle */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Subtitle
              </label>
              <input
                type="text"
                placeholder="Enter subtitle"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Description
              </label>

              <textarea
                rows={5}
                placeholder="Write description..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Card Image */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Card Image
              </label>

              <input
                type="file"
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
            </div>

            {/* Image Alt Tag */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Image Alt Tag
              </label>

              <input
                type="text"
                placeholder="Enter image alt tag"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Video */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Upload Video
              </label>

              <input
                type="file"
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
            </div>
          </div>

          {/* Vision Mission Value */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
            {/* Vision */}
            <div className="border border-gray-200 rounded-2xl p-5">
              <h3 className="text-xl font-semibold mb-5">Vision</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Vision title"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="file"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                />

                <textarea
                  rows={4}
                  placeholder="Vision description"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            {/* Mission */}
            <div className="border border-gray-200 rounded-2xl p-5">
              <h3 className="text-xl font-semibold mb-5">Mission</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Mission title"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="file"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                />

                <textarea
                  rows={4}
                  placeholder="Mission description"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            {/* Value */}
            <div className="border border-gray-200 rounded-2xl p-5">
              <h3 className="text-xl font-semibold mb-5">Value</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Value title"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                  type="file"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2"
                />

                <textarea
                  rows={4}
                  placeholder="Value description"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Counter Section */}
          <div className="mt-12">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-semibold">Counter Section</h3>
                <p className="text-sm text-gray-500">
                  Add multiple counters
                </p>
              </div>

              <button
                type="button"
                onClick={addCounter}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl transition"
              >
                + Add Counter
              </button>
            </div>

            <div className="space-y-5">
              {counters.map((item, index) => (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-2xl p-5 bg-gray-50"
                >
                  <div className="flex items-center justify-between mb-5">
                    <h4 className="font-semibold text-lg">
                      Counter {index + 1}
                    </h4>

                    {counters.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteCounter(item.id)}
                        className="text-red-500 font-medium"
                      >
                        Delete
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Counter title"
                      value={item.title}
                      onChange={(e) =>
                        handleCounterChange(
                          item.id,
                          "title",
                          e.target.value
                        )
                      }
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                      type="text"
                      placeholder="Counter subtitle"
                      value={item.subtitle}
                      onChange={(e) =>
                        handleCounterChange(
                          item.id,
                          "subtitle",
                          e.target.value
                        )
                      }
                      className="w-full border border-gray-300 rounded-xl px-4 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                      type="text"
                      placeholder="Counter value"
                      value={item.value}
                      onChange={(e) =>
                        handleCounterChange(
                          item.id,
                          "value",
                          e.target.value
                        )
                      }
                      className="w-full border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Description */}
          <div className="mt-10">
            <label className="block text-sm font-semibold mb-2">
              Footer Small Description
            </label>

            <textarea
              rows={4}
              placeholder="Write footer description..."
              className="w-full border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="mt-10 flex justify-end">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-xl font-medium transition"
            >
              Save Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AboutDetails;