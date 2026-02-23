import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

const MobileMenu = ({ menus, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[999]"
        onClick={onClose}
      />

      {/* Slider */}
      <aside className="fixed top-0 left-0 h-screen w-[80%] sm:w-[60%]
                        bg-white z-[1000] shadow-2xl
                        animate-slide-in overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <span className="font-bold text-primary-brand uppercase tracking-wider">
            Menu
          </span>
          <button onClick={onClose}>
            <X size={26} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="px-4 py-4">
          <ul className="space-y-2">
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
const MobileNavItem = ({ item, onClose }) => {
  const [open, setOpen] =useState(false);
  const hasSub = item.subMenus && item.subMenus.length > 0;

  if (!hasSub) {
    return (
      <li>
        <a
          href={item.path}
          onClick={onClose}
          className="block px-4 py-3 rounded
                     text-sm font-semibold uppercase
                     text-primary-brand hover:bg-primary-light"
        >
          {item.name}
        </a>
      </li>
    );
  }

  return (
    <li>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between
                   px-4 py-3 text-sm font-semibold uppercase
                   text-primary-brand hover:bg-primary-light rounded"
      >
        {item.name}
        <ChevronDown
          size={16}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul className="ml-4 mt-1 space-y-1">
          {item.subMenus.map((sub, idx) => (
            <li key={idx}>
              <a
                href={sub.path}
                onClick={onClose}
                className="block px-4 py-2 text-sm
                           text-gray-600 hover:text-accent-brand"
              >
                {sub.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
export default MobileMenu