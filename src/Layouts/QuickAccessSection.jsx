import {
  Info,
  Handshake,
  Trophy,
  Briefcase,
  FileText,
  Image,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuickAccessSection = () => {
  const navigate = useNavigate();

  const items = [
    { label: 'NABI Information', icon: Info, link: '/about' },
    { label: 'Collaborations', icon: Handshake, link: '/collaborations' },
    { label: 'Achievements', icon: Trophy, link: '/achievements' },
    { label: 'Career', icon: Briefcase, link: '/career' },
    { label: 'Tenders', icon: FileText, link: '/tenders' },
    { label: 'Gallery', icon: Image, link: '/gallery' },
  ];

  return (
    <section className="bg-primary-brand py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                onClick={() => navigate(item.link)}
                className="bg-white/10 backdrop-blur-sm
                           rounded-lg p-6 text-center
                           hover:bg-white/20 hover:-translate-y-1
                           transition-all duration-200
                           cursor-pointer group"
              >
                <div className="mb-4 flex justify-center text-white group-hover:scale-110 transition-transform">
                  <Icon size={32} />
                </div>

                <p className="text-white font-medium text-sm tracking-wide uppercase">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default QuickAccessSection;