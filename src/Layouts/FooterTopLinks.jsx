import React from "react";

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

const FooterLinksBar = () => {
  return (
    <div className="bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col lg:flex-row items-center justify-between gap-4">

        {/* Links */}
        <nav
          aria-label="Footer Utility Links"
          className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm"
        >
          {links.map((link, index) => (
            <a
              key={index}
              href="#"
              className="
                text-slate-300
                hover:text-white
                transition-colors
                focus:outline-none focus:ring-2 focus:ring-slate-400 rounded
              "
            >
              {link}
            </a>
          ))}
        </nav>

        {/* GST Badge */}
        <GSTBadge />
      </div>
    </div>
  );
};

export default FooterLinksBar;

/* ---------- GST Badge Component ---------- */
import { Copy, Check } from "lucide-react";
import { useState } from "react";

const GSTBadge = () => {
  const gst = "03AABAN0279L1ZM";
  const [copied, setCopied] = useState(false);

  const copyGST = async () => {
    await navigator.clipboard.writeText(gst);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-md border border-slate-700">
      <span className="text-[11px] text-slate-400 tracking-widest uppercase">
        GSTIN
      </span>

      <span className="font-mono text-sm text-white">
        {gst}
      </span>

      <button
        onClick={copyGST}
        aria-label="Copy GST Number"
        className="text-slate-400 hover:text-white transition hover:cursor-pointer"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
};