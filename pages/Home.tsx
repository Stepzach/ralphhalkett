
import React from 'react';
import { useTranslations } from '../context/localization';
import InstagramFeed from '../components/InstagramFeed';

const Home: React.FC = () => {
  const t = useTranslations();

  return (
    <>
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white bg-hero">
        <div className="z-10 p-6">
          <h1 className="text-6xl md:text-8xl font-black font-heading uppercase tracking-wider text-shadow-lg">
            {t.homeTitle}
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-light text-brand-primary">
            {t.homeSubtitle}
          </p>
        </div>
      </section>
      
      <section className="py-20 bg-brand-dark">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-4xl font-heading font-bold mb-4">{t.homeBioTitle}</h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t.homeBioText}
          </p>
        </div>
      </section>

      <InstagramFeed />
    </>
  );
};

export default Home;
