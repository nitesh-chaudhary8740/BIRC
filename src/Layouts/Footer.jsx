import React from 'react';
import FooterTopLinks from './FooterTopLinks';
import CopyrightFooter from './CopyrightFooter';

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-white ">
     <FooterTopLinks/>
     <CopyrightFooter/>
    </footer>
  );
};

export default Footer;
//  <div className="container mx-auto px-4">
        
//         {/* --- Top Section: Links & Info --- */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          
//           {/* Column 1: Contact Detail */}
//           <div className="space-y-4">
//             <h4 className="text-sm font-bold uppercase tracking-wider border-l-4 border-[#ffab40] pl-3 mb-6">
//               Contact Us
//             </h4>
//             <div className="text-[13px] text-gray-400 leading-relaxed">
//               <p className="font-semibold text-gray-300">National Agri-Food and Biomanufacturing Institute (NABI)</p>
//               <p>Knowledge City, Sector 81, Mohali,</p>
//               <p>Punjab - 140306, India</p>
//               <p className="pt-2">Email: <span className="text-[#ffab40]">contact@nabi.res.in</span></p>
//               <p>Phone: +91-172-5221100</p>
//             </div>
//           </div>

//           {/* Column 2: Quick Navigation */}
//           <div>
//             <h4 className="text-sm font-bold uppercase tracking-wider border-l-4 border-[#ffab40] pl-3 mb-6">
//               Quick Links
//             </h4>
//             <ul className="text-[13px] text-gray-400 space-y-3">
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Right to Information (RTI)</a></li>
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Annual Reports</a></li>
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Current Vacancies</a></li>
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Tender Notices</a></li>
//             </ul>
//           </div>

//           {/* Column 3: DBIM Mandatory Policies */}
//           <div>
//             <h4 className="text-sm font-bold uppercase tracking-wider border-l-4 border-[#ffab40] pl-3 mb-6">
//               Policies
//             </h4>
//             <ul className="text-[13px] text-gray-400 space-y-3">
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Website Policies</a></li>
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Copyright Policy</a></li>
//               <li><a href="#" className="hover:text-[#ffab40] hover:translate-x-1 transition-all inline-block">Disclaimer</a></li>
//             </ul>
//           </div>

//           {/* Column 4: Institutional Branding */}
//           <div className="flex flex-col items-start lg:items-end">
//             <div className="w-40 h-20 bg-white/5 border border-white/10 rounded flex items-center justify-center mb-4">
//               {/* Placeholder for Govt of India / Digital India logo */}
//               <span className="text-[10px] text-gray-500 uppercase font-bold">Institute Seal</span>
//             </div>
//             <div className="text-[12px] text-gray-500 lg:text-right">
//                Last Updated: Feb 23, 2026
//             </div>
//           </div>
//         </div>

//         {/* --- Bottom Section: Credits & Ownership --- */}
//         <div className="border-t border-gray-800 py-6">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-gray-500 tracking-widest uppercase">
//             <p className="text-center md:text-left">
//               © 2026 BRIC-NABI. All rights reserved.
//             </p>
//             <p className="text-center md:text-right">
//               Content Owned and Managed by NABI, Government of India.
//             </p>
//           </div>
//         </div>
//       </div>