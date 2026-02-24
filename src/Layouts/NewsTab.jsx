import { useNavigate } from "react-router-dom";

const news = [
  {
    date: "15 Jan 2026",
    title: "NABI signs MoU with International Research Institute",
    link: "/news/mou-international",
  },
  {
    date: "10 Jan 2026",
    title: "Breakthrough in Crop Biofortification Research",
    link: "/news/crop-biofortification",
  },
  {
    date: "10 Jan 2026",
    title: "Breakthrough in Crop Biofortification Research",
    link: "/news/crop-biofortification",
  },
  {
    date: "10 Jan 2026",
    title: "Breakthrough in Crop Biofortification Research",
    link: "/news/crop-biofortification",
  },
];

const NewsTab = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full text-[0.95rem]">

      {/* ===== TABLE HEADER (Hidden on Mobile) ===== */}
      <div
        className="
          hidden md:grid grid-cols-12
          bg-gray-50 border-b border-gray-200
          px-6 py-3
          text-[0.75rem] font-semibold uppercase tracking-wide text-gray-600
        "
      >
        <div className="col-span-2">Date</div>
        <div className="col-span-8">Latest News</div>
        <div className="col-span-2 text-right">Link</div>
      </div>

      {/* ===== TABLE BODY ===== */}
      {news.map((item, index) => (
        <div
          key={index}
          className="
            border-b border-gray-200
            px-4 md:px-6
            py-4
            hover:bg-gray-50 transition
          "
        >
          {/* Desktop Layout */}
          <div className="hidden md:grid grid-cols-12 items-start gap-2">

            <div className="col-span-2 text-teal-600 font-semibold">
              {item.date}
            </div>

            <div className="col-span-8 text-gray-800 break-words leading-relaxed">
              {item.title}
            </div>

            <div className="col-span-2 text-right">
              <button
                onClick={() => navigate(item.link)}
                className="text-primary-brand font-medium hover:underline hover:cursor-pointer "
              >
                View →
              </button>
            </div>

          </div>

          {/* Mobile Layout */}
          <div className="md:hidden space-y-2">

            <div className="text-teal-600 text-[0.8rem] font-semibold">
              {item.date}
            </div>

            <div className="text-gray-800 break-words leading-relaxed">
              {item.title}
            </div>

            <div className="text-right">
              <button
                onClick={() => navigate(item.link)}
                className="text-primary-brand text-[0.85rem] font-medium hover:underline hover:cursor-pointer"
              >
                View →
              </button>
            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsTab;