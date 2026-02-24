import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { navMenus } from "./navMenus";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const WhiteLogo = "https://nabi.res.in/images/logo.png";
  const DstLogo = "https://nabi.res.in/images/dst_logo.png";

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /* Lock body scroll on mobile menu */
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="w-full bg-primary-brand text-white shadow-md relative z-[1000]">

        {/* ================= BRANDING ================= */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4">

          {/* ===== MOBILE ===== */}
          <div className="flex flex-col gap-4 md:hidden">

            {/* Top Row */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 rounded-md hover:bg-white/10 hover:cursor-pointer"
                aria-label="Open menu"
              >
                <Menu size={26} />
              </button>

              <img
                src={WhiteLogo}
                alt="BRIC NABI Logo"
                // className="h-[3rem] w-auto object-contain"
              />
            </div>

            {/* Title + DST */}
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <h1 className="text-[0.95rem] font-bold leading-snug uppercase">
                  BRIC-National Agri-Food and Biomanufacturing Institute
                </h1>
                <p className="text-[0.8rem] font-semibold text-accent-brand mt-1">
                  (Formerly NABI & CIAB)
                </p>
              </div>

              <img
                src={DstLogo}
                alt="Department of Biotechnology"
                className="h-[3.2rem] w-auto object-contain"
              />
            </div>

            <p className="text-[0.7rem] italic opacity-90 leading-relaxed border-t border-white/20 pt-3">
              An Autonomous Institute of the Department of Biotechnology,
              Ministry of Science & Technology
            </p>
          </div>

          {/* ===== DESKTOP ===== */}
          <div className="hidden md:flex items-center gap-6">

            {/* Logo */}
            <img
              src={WhiteLogo}
              alt="BRIC NABI Logo"
            //   className="h-[4.5rem] w-auto object-contain shrink-0"
            />

            {/* Title */}
            <div className="flex-1 px-4">
              <h1 className="text-[1.4rem] lg:text-[1.6rem] uppercase leading-tight tracking-wide">
                BRIC-National Agri-Food and Biomanufacturing Institute
              </h1>
              <p className="text-[1rem] font-bold text-accent-brand mt-1">
                (Formerly NABI & CIAB)
              </p>
              <p className="text-[0.85rem] italic opacity-90">
                An Autonomous Institute of the Department of Biotechnology
              </p>
            </div>

            {/* DST */}
            <img
              src={DstLogo}
              alt="Department of Biotechnology"
              className="h-[4.5rem] w-auto object-contain shrink-0 border-l border-white/20 pl-6"
            />
          </div>
        </div>

        {/* ================= DESKTOP NAV ================= */}
        <nav className="hidden md:block bg-white border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-6 h-[2.8rem]">
            <ul className="flex items-center gap-3 h-full">
              {navMenus.map((menu, index) => (
                <NavItem key={index} item={menu} />
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* ================= MOBILE MENU ================= */}
      {isMobileMenuOpen && (
        <MobileMenu
          menus={navMenus}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

/* ================= NAV ITEM ================= */

const NavItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hasSub = item.subMenus?.length > 0;

  return (
    <li
      ref={dropdownRef}
      className="relative h-full flex items-center"
      onMouseEnter={() => hasSub && setIsOpen(true)}
      onMouseLeave={() => hasSub && setIsOpen(false)}
    >
      <button
        className={`flex items-center gap-1 px-2 h-full text-[0.7rem] font-semibold uppercase tracking-widest transition hover:cursor-pointer ${
          isOpen
            ? "text-accent-brand"
            : "text-primary-brand hover:text-accent-brand"
        }`}
      >
        {item.name}
        {hasSub && <ChevronDown size={14} />}
      </button>

      {hasSub && isOpen && (
        <ul className="absolute left-0 top-full w-72 bg-white shadow-xl border-t-4 border-primary-light z-50">
          {item.subMenus.map((sub, idx) => (
            <li key={idx}>
              <a
                href={sub.path}
                className="block px-5 py-3 text-sm text-gray-700 hover:bg-primary-light hover:text-accent-brand hover:cursor-pointer"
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