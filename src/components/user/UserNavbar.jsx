// File-path: src/components/user/UserNavbar.jsx
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { userMenus } from '../../data/user/userNavigation';


const UserNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate()
  return (
    <nav className="bg-mdl-blue text-white shadow-lg relative z-40 border-t border-white/10">
      <div className="max-w-full mx-auto flex overflow-x-auto no-scrollbar">
        {userMenus.map((menu) => {
          const isActive = location.pathname === menu.path;
          if(menu.name.toLowerCase()==="logout") return (
            <button
              key={menu.name}
              className={`px-6 cursor-pointer py-3 transition-all font-bold text-xs uppercase flex items-center whitespace-nowrap border-r border-white/10 border-t-4 ${
                isActive 
                  ? 'bg-white text-mdl-blue border-mdl-gold' 
                  : 'border-transparent hover:bg-white/10 hover:text-white'
              }`}
              onClick={()=>{
                localStorage.clear()
                alert("user logged out")
                navigate("/")
              }}
            >
              {menu.name}
            </button>)
          return (
            <Link
              key={menu.name}
              to={menu.path}
              className={`px-6 py-3 transition-all font-bold text-xs uppercase flex items-center whitespace-nowrap border-r border-white/10 border-t-4 ${
                isActive 
                  ? 'bg-white text-mdl-blue border-mdl-gold' 
                  : 'border-transparent hover:bg-white/10 hover:text-white'
              }`}
            >
              {menu.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default UserNavbar;