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
    <div className="w-full">

      {/* Table Header */}
      <div className="grid grid-cols-12 bg-gray-50 border-b border-gray-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
        <div className="col-span-2">Date</div>
        <div className="col-span-8">Event</div>
        <div className="col-span-2 text-right">Link</div>
      </div>

      {/* Table Body */}
      {events.map((event, index) => (
        <div
          key={index}
          className="grid grid-cols-12 px-6 py-4 border-b border-gray-200 text-sm hover:bg-gray-50 transition"
        >
          <div className="col-span-2 text-teal-600 font-semibold">
            {event.date}
          </div>

          <div className="col-span-8 text-text-main break-words">
            {event.title}
          </div>

          <div className="col-span-2 text-right">
            <button
              onClick={() => navigate(event.link)}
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

export default EventsTab;