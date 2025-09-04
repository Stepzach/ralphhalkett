
import React from 'react';
import { useTranslations } from '../context/localization';

interface GalleryItemProps {
  src: string;
  alt: string;
  isVideo?: boolean;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ src, alt, isVideo = false }) => (
  <div className="relative group aspect-square overflow-hidden rounded-lg shadow-lg">
    <img src={src} alt={alt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
    {isVideo && (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-brand-primary/80 rounded-full h-16 w-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <svg className="w-8 h-8 text-brand-dark" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path></svg>
        </div>
      </div>
    )}
  </div>
);


const Gallery: React.FC = () => {
  const t = useTranslations();
  
  const photos = Array.from({ length: 9 }, (_, i) => ({
    id: `p${i}`,
    src: `https://picsum.photos/800/800?random=1${i}`,
    alt: `Live event photo ${i + 1}`,
  }));

  const videos = Array.from({ length: 3 }, (_, i) => ({
    id: `v${i}`,
    src: `https://picsum.photos/800/800?random=2${i}&grayscale`,
    alt: `Live event video ${i + 1}`,
  }));

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-5xl font-heading font-black text-center mb-12">{t.galleryTitle}</h1>
      
      <section>
        <h2 className="text-3xl font-heading font-bold mb-8 border-l-4 border-brand-primary pl-4">{t.galleryPhotos}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {photos.map(photo => <GalleryItem key={photo.id} src={photo.src} alt={photo.alt} />)}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-heading font-bold mb-8 border-l-4 border-brand-primary pl-4">{t.galleryVideos}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {videos.map(video => <GalleryItem key={video.id} src={video.src} alt={video.alt} isVideo />)}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
