import React, { useEffect, useState } from 'react';
import { Megaphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Spotlight = ({
  items = [],
  interval = 3000,
  viewAllLink = '/spotlight',
  variant = 'default', // 'default' | 'overlay'
}) => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!items.length) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, interval);

    return () => clearInterval(timer);
  }, [interval, items.length]);

  if (!items.length) return null;

  return (
    <section
      className={`mx-auto max-w-6xl ${
        variant === 'overlay'
          ? 'bg-(--primary-dark) backdrop-blur-xl shadow-2xl rounded-xl'
          : 'bg-(--primary-color)  mt-3'
      }`}
    >
      <div className="flex items-center gap-4 px-6 py-4">

        {/* Icon */}
        <Megaphone className="text-white shrink-0" size={20} />

        {/* Rotating Text */}
        <span className="text-sm md:text-base font-medium text-white">
          {items[index]}
        </span>

        {/* View All Button */}
        <button
          onClick={() => navigate(viewAllLink)}
          className="ml-auto text-sm font-semibold 
                     text-accent-brand
                     px-4 py-1.5 rounded-md
                     hover:opacity-90 transition"
        >
          View All →
        </button>

      </div>
    </section>
  );
};

export default Spotlight;