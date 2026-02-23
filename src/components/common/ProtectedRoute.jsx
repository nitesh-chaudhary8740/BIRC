// File-path: src/components/common/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import AdminLayout from '../../Layouts/AdminLayout';
import UserLayout from '../../Layouts/UserLayout';

const ProtectedRoute = () => {
  const { pathname } = useLocation();
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  if (!user) return <Navigate to="/login" replace />;

  const isAdminPath = pathname.startsWith('/admin');
  const isUserPath = pathname.startsWith('/user');

  // If Admin is on Admin Path
  if (user.role === 'admin' && isAdminPath) {
    return (
      <AdminLayout>
        <Outlet /> 
      </AdminLayout>
    );
  }

  // If User is on User Path
  if (user.role === 'user' && isUserPath) {
    return (
      <UserLayout>
        <Outlet />
      </UserLayout>
    );
  }

  // Cross-role protection: Redirect to their own dashboard
  return <Navigate to={user.role === 'admin' ? '/admin' : '/user'} replace />;
};
export default ProtectedRoute;

// // src/components/common/ProtectedRoute.jsx
// import React, { useCallback, useMemo } from 'react';
// import { Navigate, Outlet, useLocation } from 'react-router-dom';
// import AdminLayout from '../../Layouts/AdminLayout';
// import UserLayout from '../../Layouts/UserLayout';
// const ProtectedRoute = () => {
//   const location = useLocation()
//   const userString = localStorage.getItem('user');
//   const user = userString ? JSON.parse(userString) : null;
//   const isSameRolePath = useCallback((role)=>{
//       return location.pathname.includes(`/${role}`)
//   },[location])
//   const existingRoute = useMemo(()=>(location.pathname.includes("/user")||location.pathname.includes('/admin')),[location]) //want to make a common global 404 page for my entire base url if user/contac (missing t in the contact then it will still redirect to that url and page will return nothing so need a page for orpahn url in my base url)
//   const isAdmin = useMemo(()=>user&&user.role==='admin',[user])

//   if (!user) return <Navigate to="/login" replace />;
//   // 2. Check for Role Authorization
//   if (user.role) {
//     //if route not exist
//     if(!existingRoute) return <div> 404 Page not found</div>
//     //if path is same according to the role
//     if(isSameRolePath(user.role)){
//      if (isAdmin)   return <AdminLayout/> 
//         else return <UserLayout/>
//     }
//     //if path is different 
//     if(!isSameRolePath(user.role)){
//         if(isAdmin) return  <Navigate to={"/admin"} replace/>
//         else return <Navigate to={"/user"} replace />
//     }


  
//   }

// };

// export default ProtectedRoute;