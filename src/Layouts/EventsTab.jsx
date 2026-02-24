import { useNavigate } from "react-router-dom";

const events = [
  {
    date: "19 Jan 2026",
    title: "Biomanufacturing Workshop 3.0",
    link: "/events/biomanufacturing-workshop",
  },
  {
    date: "22 Jan 2026",
    title: "Genome Editing Tools Workshop",
    link: "/events/genome-editing",
  },
];

const EventsTab = () => {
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
        <div className="col-span-8">Events</div>
        <div className="col-span-2 text-right">Link</div>
      </div>

      {/* ===== TABLE BODY ===== */}
      {events.map((item, index) => (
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
                className="text-primary-brand font-medium hover:underline hover:cursor-pointer"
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

export default EventsTab;