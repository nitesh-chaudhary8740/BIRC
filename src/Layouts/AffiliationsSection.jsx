const AffiliationsSection = () => {
  const logos = [
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-499-india-gov.png',
      alt: 'Government of India',
    },
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-475-briclogo1.jpeg',
      alt: 'BRIC',
    },
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-120-CIAB.png',
      alt: 'Department of Biotechnology',
    },
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-648-Biotechnology.png',
      alt: 'Department of Biotechnology',
    },
    {
      src: 'https://nabi.res.in/backend/web/img/slider/resize/banner-82-BioE3.png',
      alt: 'Biotechnology Industry Research Assistance Council',
    },
  ];

  return (
    <section className="bg-gray-50 py-12 border-t">
      <div className="max-w-7xl mx-auto px-6">

        <h3 className="text-center text-sm font-semibold 
                       text-gray-600 uppercase tracking-wider mb-10">
          Affiliated & Partner Organizations
        </h3>

        <div className="flex flex-wrap justify-center items-center gap-12">
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo.src}
              alt={logo.alt}
              className="h-16 object-contain grayscale
                         hover:grayscale-0 transition duration-300"
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default AffiliationsSection;