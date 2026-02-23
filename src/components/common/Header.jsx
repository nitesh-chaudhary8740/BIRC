// File Path: src/components/common/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="bg-mdl-navy text-white py-4">
      <div className="max-w-350 mx-auto px-6 flex justify-between items-center">
        {/* Left Branding Block */}
        <div className="flex items-center gap-5">
          <div className="bg-white p-1 rounded-sm">
            <img src="/assets/mdl-logo.png" alt="MDL Logo" className="h-16 w-auto object-contain" />
          </div>
          <div className="flex flex-col border-l border-white/20 pl-5">
            <h1 className="font-black text-xl leading-tight uppercase">
              Mazagon Dock Shipbuilders Limited
            </h1>
            <p className="text-mdl-gold text-xs font-bold uppercase">Ministry of Defence</p>
            <p className="text-white/70 text-[10px] uppercase">A Govt. of India Undertaking</p>
            <p className="text-white font-bold text-[11px] uppercase mt-1 tracking-widest">
              Shipbuilders to the Nation
            </p>
          </div>
        </div>

        {/* Right Branding Text */}
        <div className="hidden lg:block">
          <h2 className="font-bold text-2xl uppercase tracking-tighter opacity-80">
            Mazagon Dock Shipbuilders Limited
          </h2>
        </div>
      </div>
    </header>
  );
};

export default Header;