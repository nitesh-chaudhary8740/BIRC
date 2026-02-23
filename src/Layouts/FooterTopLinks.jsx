import React from "react";

const FooterTopLinks = () => {
  const links = [
    "RTI",
    "Grievance Redressal",
    "Website Policies",
    "Institutional Repository",
    "Sitemap",
    "Help",
    "BRIC e-Office",
    "NABI Email",
    "Intranet",
  ];

  return (
    // Base container with a slightly darker border at the bottom for separation
    <div className="bg-[#0E6174] text-gray-100 py-3 font-sans border-b border-[#0a4654]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Navigation Links Section */}
        <nav 
          aria-label="Footer Quick Links" 
          className="flex flex-wrap justify-center lg:justify-start items-center gap-x-3 gap-y-2 text-[13px] md:text-sm"
        >
          {links.map((link, index) => (
            <React.Fragment key={index}>
              <a
                href="#"
                className="hover:text-[#fde047] transition-colors duration-200 whitespace-nowrap outline-none focus:ring-2 focus:ring-[#fde047] rounded-sm px-1"
              >
                {link}
              </a>
              
              {/* Divider - Made slightly muted so it doesn't distract from the links */}
              {index !== links.length - 1 && (
                <span className="text-[#4793a5] select-none text-xs" aria-hidden="true">
                  |
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* GST Section - Converted into a professional badge/pill */}
        <div 
          className="flex items-center bg-[#0b4d5c] px-3 py-1.5 rounded-md text-xs md:text-sm border border-[#16788f] shadow-inner whitespace-nowrap"
          title="Goods and Services Tax Identification Number"
        >
          <span className="text-[#a5d0db] mr-2 font-medium tracking-wide uppercase text-[11px] md:text-xs">
            GSTIN
          </span>
          <span className="font-mono font-semibold text-white tracking-widest">
            03AABAN0279L1ZM
          </span>
        </div>

      </div>
    </div>
  );
};

export default FooterTopLinks;