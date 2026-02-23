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
];

const NewsTab = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">

      {/* Table Header */}
      <div className="grid grid-cols-12 bg-gray-50 border-b border-gray-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
        <div className="col-span-2">Date</div>
        <div className="col-span-8">Latest News</div>
        <div className="col-span-2 text-right">Link</div>
      </div>

      {/* Table Body */}
      {news.map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-12 px-6 py-4 border-b border-gray-200 text-sm hover:bg-gray-50 transition"
        >
          <div className="col-span-2 text-teal-600 font-semibold">
            {item.date}
          </div>

          <div className="col-span-8 text-text-main break-words">
            {item.title}
          </div>

          <div className="col-span-2 text-right">
            <button
              onClick={() => navigate(item.link)}
              className="text-primary-brand font-medium hover:underline"
            >
              View →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewsTab;