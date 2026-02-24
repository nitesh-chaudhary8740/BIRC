import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

const MobileMenu = ({ menus, onClose }) => {
  return (
    <>
      {/* Overlay with blur */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] transition-opacity"
        onClick={onClose}
      />

      {/* Sliding Drawer */}
      <aside
        className="
          fixed top-0 left-0 h-screen
          w-[85%] sm:w-[65%]
          bg-white
          z-[1000]
          shadow-2xl
          transform transition-transform duration-300 ease-in-out
          translate-x-0
          overflow-y-auto
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-gray-50">
          <span className="text-lg font-semibold text-primary-brand tracking-wide">
            Navigation
          </span>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Menu List */}
        <nav className="px-5 py-6">
          <ul className="space-y-3">
            {menus.map((menu, index) => (
              <MobileNavItem
                key={index}
                item={menu}
                onClose={onClose}
              />
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

/* ----------------- NAV ITEM ----------------- */

const MobileNavItem = ({ item, onClose }) => {
  const [open, setOpen] = useState(false);
  const hasSub = item.subMenus && item.subMenus.length > 0;

  if (!hasSub) {
    return (
      <li>
        <a
          href={item.path}
          onClick={onClose}
          className="
            block px-4 py-3 rounded-lg
            text-[0.95rem] font-medium
            text-gray-800
            hover:bg-gray-100
            active:scale-[0.98]
            transition
          "
        >
          {item.name}
        </a>
      </li>
    );
  }

  return (
    <li>
      {/* Parent Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`
          w-full flex items-center justify-between
          px-4 py-3 rounded-lg
          text-[0.95rem] font-medium
          transition
          ${open
            ? "bg-primary-light text-primary-brand"
            : "text-gray-800 hover:bg-gray-100"}
        `}
      >
        {item.name}

        <ChevronDown
          size={18}
          className={`
            transition-transform duration-300
            ${open ? "rotate-180 text-primary-brand" : ""}
          `}
        />
      </button>

      {/* Submenu */}
      <div
        className={`
          overflow-hidden transition-all duration-300
          ${open ? "max-h-96 mt-2" : "max-h-0"}
        `}
      >
        <ul className="ml-4 border-l border-gray-200 pl-4 space-y-1">
          {item.subMenus.map((sub, idx) => (
            <li key={idx}>
              <a
                href={sub.path}
                onClick={onClose}
                className="
                  block py-2 text-sm
                  text-gray-600
                  hover:text-primary-brand
                  hover:translate-x-1
                  transition-all
                "
              >
                {sub.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

export default MobileMenu;