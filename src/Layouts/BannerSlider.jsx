import React, { useEffect, useState, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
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
  }, [banners.length, interval, paused]);

  if (!banners.length) return null;

  const nextSlide = () =>
    setCurrent((p) => (p + 1) % banners.length);
  const prevSlide = () =>
    setCurrent((p) => (p - 1 + banners.length) % banners.length);

  return (
    <>
      {/* ================= SLIDER ================= */}
      <section
        aria-label="Homepage Banner"
        className={`
          relative w-full group
          h-[65vh] sm:h-[70vh] max-h-[720px] min-h-[380px]
          ${spotlightMode === "overlay" ? "pb-24" : "overflow-hidden"}
        `}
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

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/45" />

            {/* Text */}
            <div className="absolute inset-0 flex items-center">
              <div className="container max-w-4xl px-4 text-white">
                <h1 className="text-[1.6rem] sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                  {banner.title}
                </h1>
                <p className="mt-3 text-[0.95rem] sm:text-lg md:text-xl text-gray-100 max-w-2xl">
                  {banner.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* ================= CONTROLS ================= */}

        {/* Left */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="
            absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30
            opacity-100 sm:opacity-0 sm:group-hover:opacity-100
            bg-white/20 backdrop-blur-md hover:bg-white/30
            p-2.5 sm:p-3 rounded-full text-white
          "
        >
          <ChevronLeft size={22} />
        </button>

        {/* Right */}
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="
            absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30
            opacity-100 sm:opacity-0 sm:group-hover:opacity-100
            bg-white/20 backdrop-blur-md hover:bg-white/30
            p-2.5 sm:p-3 rounded-full text-white
          "
        >
          <ChevronRight size={22} />
        </button>

        {/* Pause / Play */}
        <button
          onClick={() => setPaused((p) => !p)}
          aria-label="Pause slideshow"
          className="
            absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-30
            opacity-100 sm:opacity-0 sm:group-hover:opacity-100
            bg-white/20 backdrop-blur-md hover:bg-white/30
            p-2.5 rounded-full text-white
          "
        >
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>

        {/* Indicators */}
        <div className="absolute bottom-5 right-4 sm:right-6 flex gap-2 z-30">
          {banners.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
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
        <div className="mt-6">
          <Spotlight {...spotlightProps} />
        </div>
      )}
    </>
  );
};

export default BannerSlider;