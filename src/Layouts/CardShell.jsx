import { useNavigate } from 'react-router-dom';

const CardShell = ({ title, children, viewAllLink }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border border-gray-200 rounded-md shadow-sm flex flex-col h-[420px]">

      {/* Header */}
      <div className="border-b px-4 py-3">
        <h3 className="text-lg font-semibold text-primary-brand uppercase text-center">
          {title}
        </h3>
      </div>

      {/* Body */}
      <div className="flex-1 px-4 py-3 overflow-hidden">
        {children}
      </div>

      {/* Footer (Only if link exists) */}
      {viewAllLink && (
        <div className="border-t px-4 py-3">
          <button
            onClick={() => navigate(viewAllLink)}
            className="w-full bg-primary-brand text-white text-sm font-semibold py-2 rounded-md
                       hover:bg-primary-dark transition-colors"
          >
            View All
          </button>
        </div>
      )}
    </div>
  );
};

export default CardShell;