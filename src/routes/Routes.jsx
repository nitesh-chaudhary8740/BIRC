import React from 'react'
import { Navigate, Route,Routes } from 'react-router-dom'
import Layout from '../Layouts/Layout'
import HomePage from '../Layouts/Homepage'

function BricRoutes() {
  return (
 <Routes>
       {/* Admin Route Group */}
      <Route path="/" element={<Layout/>}>
      <Route index element={<HomePage/>}>
        {/* No-direct url/UI interaction */}

      
      </Route> 
     <Route path="*" element={<Navigate to="/404" replace />} />
      </Route> 
      </Routes>
  )
}

export default BricRoutes
