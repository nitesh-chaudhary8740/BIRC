import React from "react";

const FooterMain = () => {
  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const visitorCount = "1746516".split("");

  return (
    <footer className="bg-[#0b1220] text-slate-300">

      {/* Accent Divider */}
      <div className="h-[3px] bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500" />

      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* LEFT : COPYRIGHT */}
          <div className="text-center lg:text-left">
            <p className="text-sm font-semibold text-white">
              © NABI 2018 – {today.getFullYear()}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Last reviewed on{" "}
              <span className="text-slate-200">{formattedDate}</span>
            </p>
          </div>

          {/* CENTER : VISITOR COUNTER */}
          <div className="flex items-center gap-4">

            <span className="text-[11px] uppercase tracking-widest text-slate-400">
              Visitors
            </span>

            <div className="flex overflow-hidden rounded-md border border-slate-700 bg-black">
              {visitorCount.map((digit, index) => (
                <span
                  key={index}
                  className="
                    px-2 py-1
                    font-mono text-sm
                    text-emerald-400
                    border-r border-slate-700
                    last:border-r-0
                  "
                >
                  {digit}
                </span>
              ))}
            </div>

          </div>

          {/* RIGHT : CREDITS */}
          <div className="text-center lg:text-right text-xs sm:text-sm">
            <p>
              Content owned & maintained by{" "}
              <span className="text-white font-medium">NABI</span>
            </p>
            <p className="text-slate-400 mt-1">
              Designed & Developed by{" "}
              <span className="text-sky-400 hover:underline cursor-pointer">
                Netbeans Systems
              </span>
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default FooterMain;