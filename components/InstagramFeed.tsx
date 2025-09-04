
import React from 'react';
import { useTranslations } from '../context/localization';

const InstagramFeed: React.FC = () => {
  const t = useTranslations();

  const mockPosts = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    imageUrl: `https://picsum.photos/500/500?random=${i+1}`,
    alt: `Instagram post ${i + 1}`,
  }));

  return (
    <section className="py-16 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-heading font-bold text-center mb-8">
          {t.instagramFeedTitle}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
          {mockPosts.map((post) => (
            <a key={post.id} href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group block overflow-hidden">
              <img
                src={post.imageUrl}
                alt={post.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                loading="lazy"
              />
            </a>
          ))}
        </div>
        <div className="text-center mt-8">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-block bg-brand-primary text-brand-dark font-bold py-3 px-8 rounded-lg hover:bg-opacity-80 transition-all duration-300">
                Follow on Instagram
            </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
