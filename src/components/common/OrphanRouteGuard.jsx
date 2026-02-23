import { Navigate, useLocation } from "react-router-dom";

const OrphanRouteGuard = () => {
  const { pathname } = useLocation();
  const validPrefixes = ['/admin/', '/user/', '/login', '/404'];
  const isRoot = pathname === '/';
  const isRootAdmin= pathname==='/admin'
  const isRootUser= pathname==='/User'
  const isValidPath = validPrefixes.some(prefix => pathname.startsWith(prefix));

  if (!isRoot &&!isRootAdmin &&!isRootUser && !isValidPath) {
    return <Navigate to="/404" replace />;
  }
  return null;
};
export default OrphanRouteGuard