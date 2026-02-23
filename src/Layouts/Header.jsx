import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { navMenus } from "./navMenus";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const WhiteLogo = "https://nabi.res.in/images/logo.png";
  const DstLogo = "https://nabi.res.in/images/dst_logo.png";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="w-full shadow-md relative z-[1000] font-inter">

        {/* ================= BRANDING SECTION ================= */}
        <div className="bg-primary-brand text-white border-b border-white/10 px-[4%] py-[2%]">

          {/* ================= MOBILE HEADER ================= */}
          <div className="md:hidden space-y-4">

            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 rounded hover:bg-white/10"
                aria-label="Open menu"
              >
                <Menu size={26} />
              </button>

              <img
                src={WhiteLogo}
                alt="BRIC NABI Logo"
                className="object-contain shrink-0"
              />
            </div>

            {/* Title + DST Logo */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-grow space-y-2">
                <h2 className="text-[16px] font-bold uppercase leading-snug tracking-wide">
                  BRIC-National Agri-Food and Biomanufacturing Institute
                </h2>

                <p className="text-sm font-bold text-accent-brand">
                  (Formerly NABI & CIAB)
                </p>
              </div>

              <img
                src={DstLogo}
                alt="Department of Biotechnology"
                className="object-contain shrink-0"
              />
            </div>

            {/* Autonomous Line */}
            <p className="text-[11px] italic opacity-90 border-t border-white/20 pt-3 leading-relaxed">
              An Autonomous Institute of the Department of Biotechnology,
              Ministry of Science & Technology
            </p>
          </div>

          {/* ================= DESKTOP HEADER ================= */}
          <div className="hidden md:flex items-center justify-between gap-8">

            {/* Left Logo */}
            <div className="flex shrink-0">
              <img
                src={WhiteLogo}
                alt="BRIC NABI Logo"
                className="object-contain shrink-0"
              />
            </div>

            {/* Title */}
            <div className="flex-grow px-6">
              <h2 className="text-2xl uppercase tracking-wide leading-tight">
                BRIC-National Agri-Food and Biomanufacturing Institute
              </h2>

              <div className="mt-2 space-y-1">
                <p className="text-lg font-bold text-accent-brand">
                  (Formerly NABI & CIAB)
                </p>
                <p className="text-sm italic opacity-90">
                  An Autonomous Institute of the Department of Biotechnology
                </p>
              </div>
            </div>

            {/* Right DST Logo */}
            <div className="flex justify-end border-l border-white/20 pl-8 shrink-0">
              <img
                src={DstLogo}
                alt="Department of Biotechnology"
                className="object-contain shrink-0"
              />
            </div>
          </div>
        </div>

        {/* ================= DESKTOP NAVBAR ================= */}
        <nav className="hidden md:block bg-white border-b border-gray-200">
          <div className="max-w-[1280px] mx-auto px-8 h-[45px]">
            <ul className="flex items-center gap-4 h-full">
              {navMenus.map((menu, index) => (
                <NavItem key={index} item={menu} />
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* ================= MOBILE SLIDE MENU ================= */}
      {isMobileMenuOpen && (
        <MobileMenu
          menus={navMenus}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

/* ================= DESKTOP NAV ITEM ================= */

const NavItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  const hasSub = item.subMenus?.length > 0;

  const handleEnter = () => {
    clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <li
      ref={dropdownRef}
      className="relative h-full flex items-center"
      onMouseEnter={hasSub ? handleEnter : undefined}
      onMouseLeave={hasSub ? handleLeave : undefined}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1 px-2 h-full text-[12px] font-semibold uppercase tracking-widest transition-colors ${
          isOpen
            ? "text-accent-brand"
            : "text-primary-brand hover:text-accent-brand"
        }`}
      >
        {item.name}

        {hasSub && (
          <ChevronDown
            size={14}
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </button>

      {hasSub && isOpen && (
        <ul className="absolute left-0 top-full w-72 bg-white shadow-2xl border-t-4 border-primary-light z-[100]">
          {item.subMenus.map((sub, idx) => (
            <li key={idx}>
              <a
                href={sub.path}
                className="block px-6 py-3 text-sm text-gray-600 hover:bg-primary-light hover:text-accent-brand transition-all"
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

export default Header;