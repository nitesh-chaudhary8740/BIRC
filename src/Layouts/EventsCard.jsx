import CardShell from "./CardShell";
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

const EventsCard = () => {
  const navigate = useNavigate();

  return (
    <CardShell title="Events" viewAllLink="/events">
      <div
        className="
          h-full
          overflow-y-auto
          pr-2
          space-y-4
        "
      >
        {events.length === 0 ? (
          <p className="text-sm text-gray-500 text-center mt-10">
            No events available
          </p>
        ) : (
          events.map((event, index) => (
            <div
              key={index}
              className="
                border-b border-gray-200 last:border-none
                pb-3
              "
            >
              {/* Date */}
              <p className="text-[0.85rem] font-semibold text-teal-600">
                {event.date}
              </p>

              {/* Title */}
              <p
                className="
                  mt-1
                  text-[0.95rem]
                  text-gray-800
                  leading-relaxed
                  break-words
                "
              >
                {event.title}
              </p>

              {/* Action */}
              <button
                onClick={() => navigate(event.link)}
                className="
                  mt-2
                  inline-block
                  text-[0.85rem]
                  font-medium
                  text-primary-brand
                  hover:underline
                "
              >
                View →
              </button>
            </div>
          ))
        )}
      </div>
    </CardShell>
  );
};

export default EventsCard;