import CardShell from './CardShell';
import { useNavigate } from 'react-router-dom';

const news = [
  {
    date: '22 Jan 2026',
    title:
      'NABI congratulates Dr. Tushar Matta on receiving the Dr. Gregor Reid Award 2026',
    link: '/news/gregor-reid-award',
  },
  {
    date: '30 Sep 2025',
    title:
      'Applications invited for Scientific Positions (Direct Recruitment / Deputation)',
    link: '/news/scientific-positions',
  },
  {
    date: '30 Sep 2025',
    title:
      'Applications invited for Scientific Positions (Direct Recruitment / Deputation)',
    link: '/news/scientific-positions',
  },
  {
    date: '30 Sep 2025',
    title:
      'Applications invited for Scientific Positions (Direct Recruitment / Deputation)',
    link: '/news/scientific-positions',
  },
  {
    date: '30 Sep 2025',
    title:
      'Applications invited for Scientific Positions (Direct Recruitment / Deputation)',
    link: '/news/scientific-positions',
  },
  {
    date: '30 Sep 2025',
    title:
      'Applications invited for Scientific Positions (Direct Recruitment / Deputation)',
    link: '/news/scientific-positions',
  },
  {
    date: '30 Sep 2025',
    title:
      'Applications invited for Scientific Positions (Direct Recruitment / Deputation)',
    link: '/news/scientific-positions',
  },
];

const LatestNewsCard = () => {
  const navigate = useNavigate();

  return (
    <CardShell title="Latest News" viewAllLink="/latest-news">
      <div className="h-full overflow-y-auto pr-2 space-y-4">
        {news.map((item, index) => (
          <div key={index} className="border-b pb-3 border-gray-300 last:border-none">
            <p className="text-sm font-semibold text-primary-brand">
              {item.date}
            </p>
            <p className="text-sm mt-1 text-text-main leading-snug">
              {item.title}
            </p>
            <button
              onClick={() => navigate(item.link)}
              className="mt-2 text-sm text-primary-brand font-medium hover:underline"
            >
              View →
            </button>
          </div>
        ))}
      </div>
    </CardShell>
  );
};

export default LatestNewsCard;