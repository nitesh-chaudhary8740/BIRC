import {
  Info,
  Handshake,
  Trophy,
  Briefcase,
  FileText,
  Image,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const QuickAccessSection = () => {
  const navigate = useNavigate();

  const items = [
    { label: "NABI Information", icon: Info, link: "/about" },
    { label: "Collaborations", icon: Handshake, link: "/collaborations" },
    { label: "Achievements", icon: Trophy, link: "/achievements" },
    { label: "Career", icon: Briefcase, link: "/career" },
    { label: "Tenders", icon: FileText, link: "/tenders" },
    { label: "Gallery", icon: Image, link: "/gallery" },
  ];

  return (
    <section className="bg-primary-brand py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-6
            gap-4 sm:gap-6
          "
        >
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                onClick={() => navigate(item.link)}
                className="
                  group
                  bg-white/10 backdrop-blur-md
                  rounded-xl
                  px-4 py-6
                  min-h-[8.5rem]
                  flex flex-col items-center justify-center gap-3
                  text-center
                  transition-all duration-200
                  hover:bg-white/20 hover:-translate-y-1 hover:cursor-pointer
                  focus:outline-none focus:ring-2 focus:ring-white/40
                "
              >
                {/* Icon */}
                <Icon
                  size={28}
                  className="
                    text-white
                    transition-transform duration-200
                    group-hover:scale-110
                  "
                />

                {/* Label */}
                <span
                  className="
                    text-white
                    font-medium
                    leading-snug
                    text-[clamp(0.75rem,0.85vw,0.9rem)]
                    break-words
                  "
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default QuickAccessSection;