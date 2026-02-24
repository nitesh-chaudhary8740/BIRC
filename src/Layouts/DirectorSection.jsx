import { Mail, Phone, User } from 'lucide-react';

const DirectorSection = ({ showMessage = false }) => {
  return (
    <section className="bg-white pt-15 border-b border-gray-100">
      <div className="container px-4">

        <div className="flex flex-col md:flex-row gap-10 items-start">

          {/* Image */}
          <div className="shrink-0">
            <img
              src="https://nabi.res.in/backend/web/img/profile/profile-181-12ednabi.jpg"
              alt="Executive Director"
              className="w-40 h-52 md:w-44 md:h-56 object-cover 
                         rounded-xl shadow-md"
            />
          </div>

          {/* Content */}
          <div className="flex-1">

            <h2 className="text-2xl font-bold text-primary-brand">
              Prof. Ashwani Pareek
            </h2>

            <p className="text-sm text-gray-500 mb-5 tracking-wide">
              Executive Director
            </p>

            {showMessage && (
              <p className="text-[15px] text-gray-700 leading-relaxed mb-6 max-w-3xl">
                Welcome to BRIC–NABI. Our institute is committed to advancing
                agri-food biotechnology through cutting-edge research,
                innovation, and national collaboration to empower sustainable
                development and scientific excellence.
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-8 pt-2">
              <button className="flex items-center gap-2 text-primary-brand text-sm font-medium hover:opacity-80 transition hover:cursor-pointer">
                <User size={16} /> Profile
              </button>

              <button className="flex items-center gap-2 text-primary-brand text-sm font-medium hover:opacity-80 transition hover:cursor-pointer">
                <Mail size={16} /> Message
              </button>

              <button className="flex items-center gap-2 text-primary-brand text-sm font-medium hover:opacity-80 transition hover:cursor-pointer">
                <Phone size={16} /> Contact
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default DirectorSection;