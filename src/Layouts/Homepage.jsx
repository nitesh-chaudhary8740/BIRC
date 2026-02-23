import React from 'react';
import BannerSlider from './BannerSlider';
import Spotlight from './Spotlight';
import HomeCardsSection from './HomeCardsSection';
import QuickAccessSection from './QuickAccessSection';
// import AffiliationsSection from './AffiliationsSection';
import GovtLogos from './GovtLogos';
import HomeTabsSection from './HomeTabsSection';
import DirectorSection from './DirectorSection';



const HomePage = () => {
  const banners = [
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-435-DSC_6303.JPG',
      alt: 'NABI Campus View',
      title: 'National Agri-Food Biotechnology Institute',
      subtitle: 'An Autonomous Institute of the Department of Biotechnology',
    },
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-170-IMG_7677.JPG',
      alt: 'Research Facilities',
      title: 'World-Class Research Facilities',
      subtitle: 'Driving Innovation in Agri-Food Biotechnology',
    },
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-292-IMG_0315.JPG',
      alt: 'Scientific Excellence',
      title: 'Scientific Excellence',
      subtitle: 'Empowering Researchers & Innovators',
    },
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-354-remastered.jpg',
      alt: 'Scientific Excellence',
      title: 'Scientific Excellence',
      subtitle: 'Empowering Researchers & Innovators',
    },
  ];

  const spotlightItems = [
    'Charges List',
    'HPC User Charges',
    'Instruments (User Charges)',
    'Biomanufacturing Workshop 3.0',
    'Latest Research Publications',
  ];

  return (
    <div>
      {/* 1. Hero Banner */}
    <BannerSlider
  banners={banners}
  interval={1200}
  spotlightMode="overlay"

  spotlightProps={{
    items: spotlightItems,
    viewAllLink: "/spotlight",
  }}
/>

   
        {/* <HomeCardsSection/> */}
        <DirectorSection showMessage={true} />
        <HomeTabsSection/>
        <QuickAccessSection/>
        {/* <AffiliationsSection/> */}
        <GovtLogos/>
    </div>
  );
};

export default HomePage;