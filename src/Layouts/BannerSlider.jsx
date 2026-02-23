import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from "lucide-react";
import Spotlight from "./Spotlight";

const BannerSlider = ({
  banners = [],
  interval = 3000,
  spotlightMode = "separate", // "overlay" | "separate"
  spotlightProps = null,
}) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    if (!banners.length || paused) return;

    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, interval);

    return () => clearInterval(timerRef.current);
  }, [banners, interval, paused]);

  if (!banners.length) return null;

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % banners.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <>
      {/* ================= SLIDER ================= */}
      <section
        aria-label="Homepage Banner"
        className={`relative w-full h-[60vh] min-h-[420px] group ${
          spotlightMode === "overlay"
            ? "overflow-visible pb-16"
            : "overflow-hidden"
        }`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Slides */}
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={banner.src}
              alt={banner.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />

            {/* Text */}
            <div className="absolute inset-0 flex items-center">
              <div className="container max-w-3xl text-white">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                  {banner.title}
                </h1>
                <p className="mt-4 text-lg md:text-xl text-gray-100">
                  {banner.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* ================= CONTROLS ================= */}

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30
          opacity-0 group-hover:opacity-100 transition
          bg-white/20 backdrop-blur-md hover:bg-white/30
          p-3 rounded-full text-white"
        >
          <ChevronLeft size={26} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30
          opacity-0 group-hover:opacity-100 transition
          bg-white/20 backdrop-blur-md hover:bg-white/30
          p-3 rounded-full text-white"
        >
          <ChevronRight size={26} />
        </button>

        {/* Pause / Play */}
        <button
          onClick={() => setPaused((p) => !p)}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30
          opacity-0 group-hover:opacity-100 transition
          bg-white/20 backdrop-blur-md hover:bg-white/30
          p-3 rounded-full text-white"
        >
          {paused ? <Play size={20} /> : <Pause size={20} />}
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 right-6 flex gap-2 z-30">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-3 w-3 rounded-full transition ${
                i === current ? "bg-white scale-110" : "bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* ================= OVERLAY SPOTLIGHT ================= */}
        {spotlightMode === "overlay" && spotlightProps && (
          <div className="absolute bottom-0 translate-y-1/2 left-0 right-0 z-40 px-4">
            <Spotlight {...spotlightProps} variant="overlay" />
          </div>
        )}
      </section>

      {/* ================= SEPARATE SPOTLIGHT ================= */}
      {spotlightMode === "separate" && spotlightProps && (
        <Spotlight {...spotlightProps} />
      )}
    </>
  );
};

export default BannerSlider;