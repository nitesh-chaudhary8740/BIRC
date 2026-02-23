// File-path:src/components/admin/AdminNavbar.jsx
import React, { useState } from 'react';
import { adminMenus } from '../../data/admin/adminNavigation.js';
import { Link, useNavigate } from 'react-router-dom';

const AdminNavbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const navigate = useNavigate()
  return (
    <nav className="bg-mdl-blue text-white shadow-lg relative z-40 border-t border-white/10 pl-2">
      <div className="max-w-350 mx-auto flex">
        {Object.keys(adminMenus).map((menuName) => (
          <div 
            key={menuName}
            className="relative group border-r border-white/10"
            onMouseEnter={() => setActiveMenu(menuName)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            {/* Main Tab - Turns white with gold top border on hover/active */}
            <div className={`px-5 py-3 cursor-default transition-all font-bold text-xs uppercase flex items-center gap-2 border-t-4 ${
              activeMenu === menuName 
                ? 'bg-white text-mdl-blue border-mdl-gold' 
                : 'border-transparent hover:bg-white/10'
            }`}>
              {menuName} <span className="text-[9px] opacity-60">▼</span>
            </div>

            {/* Dropdown Menu */}
            {activeMenu === menuName && (
              <div className="absolute left-0 w-64 bg-white text-slate-800 shadow-2xl z-50 border-t-2 border-mdl-gold">
                {adminMenus[menuName].map((sub) => sub.name.toLowerCase()==="logout"?(
                  <button
                    key={sub.name}
                      onClick={()=>{
                localStorage.clear()
                  navigate("/")
              }}
                    className="block cursor-pointer px-4 py-3 text-[11px] font-bold border-b border-gray-50 hover:bg-gray-100 hover:text-mdl-blue transition-colors uppercase"
                  >
                    {sub.name}
                  </button>
                ): (
                  <Link
                    key={sub.name}
                    to={sub.path}
                    className="block px-4 py-3 text-[11px] font-bold border-b border-gray-50 hover:bg-gray-100 hover:text-mdl-blue transition-colors uppercase"
                  >
                    {sub.name}
                  </Link>
                )
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
};

export default AdminNavbar;