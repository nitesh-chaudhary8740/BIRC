import CardShell from './CardShell';
import { useNavigate } from 'react-router-dom';

const events = [
  {
    date: '19 Jan 2026',
    title: 'Biomanufacturing Workshop 3.0',
    link: '/events/biomanufacturing-workshop',
  },
  {
    date: '22 Jan 2026',
    title: 'Genome Editing Tools Workshop',
    link: '/events/genome-editing',
  },
];

const EventsCard = () => {
  const navigate = useNavigate();

  return (
    <CardShell title="Events" viewAllLink="/events">
      <div className="h-full overflow-y-auto pr-2 space-y-4 hover:scrollbar-thin">
        {events.length === 0 ? (
          <p className="text-sm text-text-muted text-center mt-10">
            No events available
          </p>
        ) : (
          events.map((event, index) => (
            <div
              key={index}
              className="border-b pb-3 last:border-none  border-gray-300"
            >
              <p className="text-sm font-semibold text-primary-brand">
                {event.date}
              </p>
              <p className="text-sm mt-1 text-text-main">
                {event.title}
              </p>
              <button
                onClick={() => navigate(event.link)}
                className="mt-2 text-sm text-primary-brand font-medium hover:underline"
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