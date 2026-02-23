import React from 'react';
import EventsCard from './EventsCard';
import LatestNewsCard from './LatestNewsCard';
import DirectorCard from './DirectorCard';


const HomeCardsSection = () => {
  return (
    <section className="bg-gray-100 py-10">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-6">
        <EventsCard />
        <LatestNewsCard />
        <DirectorCard />
      </div>
    </section>
  );
};

export default HomeCardsSection;