import React, { useState } from "react";

const PreHeader = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#f4f7f9] border-b border-gray-200 text-primary-brand text-[12px]">
      <div className="max-w-7xl mx-auto px-4 py-2">

        {/* ================= DESKTOP ================= */}
        <div className="hidden md:flex items-center justify-end gap-6">

          <a
            href="#main-content"
            className="font-medium hover:underline"
          >
            Skip to Main Content
          </a>

          {/* A11y Hover */}
          <div className="relative group">
            <button className="font-medium hover:underline">
              Accessibility Options
            </button>

            <div className="absolute right-0 mt-2 hidden group-hover:flex gap-2 bg-white border shadow-md rounded p-2 z-9999">
              <button className="px-2 py-1 border">A-</button>
              <button className="px-2 py-1 border bg-primary-brand text-white">A</button>
              <button className="px-2 py-1 border">A+</button>
            </div>
          </div>

          <div className="flex gap-2 font-medium">
            <button>हिन्दी</button>
            <span className="text-gray-400">|</span>
            <button>English</button>
          </div>

        </div>

        {/* ================= MOBILE (2 COLUMN GRID) ================= */}
        <div className="md:hidden grid grid-cols-2 gap-y-2">

          {/* Row 1 Left */}
          <a
            href="#main-content"
            className="font-medium"
          >
            Skip to Main Content
          </a>

          {/* Row 1 Right */}
          <div className="relative justify-self-end">
            <button
              onClick={() => setOpen(!open)}
              className="font-medium"
            >
              Accessibility
            </button>

            {open && (
              <div className="absolute right-0 mt-2 bg-white border shadow-md rounded p-2 flex gap-2 z-9999">
                <button className="px-2 py-1 border">A-</button>
                <button className="px-2 py-1 border bg-primary-brand text-white">A</button>
                <button className="px-2 py-1 border">A+</button>
              </div>
            )}
          </div>

          {/* Row 2 Right Column Only */}
          <div />
          <div className="flex gap-2 justify-self-end font-medium">
            <button>हिन्दी</button>
            <span className="text-gray-400">|</span>
            <button>English</button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PreHeader;