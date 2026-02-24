import CardShell from './CardShell';
import { User, Mail, Phone } from 'lucide-react';

const DirectorCard = () => {
  return (
    <CardShell title="Executive Director">
      <div className="flex flex-col items-center text-center h-full">

        {/* Photo */}
        <img
          src="https://nabi.res.in/backend/web/img/profile/profile-181-12ednabi.jpg"
          alt="Executive Director"
          className="w-36 h-44 object-cover rounded-md shadow-md mb-4"
        />

        {/* Actions */}
        <div className="flex gap-4 mb-4">
          <button className="flex items-center gap-1 text-primary-brand text-sm font-medium hover:underline hover:cursor-pointer">
            <User size={16} /> Profile
          </button>
          <button className="flex items-center gap-1 text-primary-brand text-sm font-medium hover:underline hover:cursor-pointer">
            <Mail size={16} /> Message
          </button>
          <button className="flex items-center gap-1 text-primary-brand text-sm font-medium hover:underline hover:cursor-pointer">
            <Phone size={16} /> Contact
          </button>
        </div>

        {/* Name */}
        <p className="text-sm font-semibold text-primary-brand">
          Prof. Ashwani Pareek
        </p>
        <p className="text-sm text-text-muted">
          Executive Director
        </p>

      </div>
    </CardShell>
  );
};

export default DirectorCard;