
import React from 'react';
import { useTranslations } from '../context/localization';

const Music: React.FC = () => {
  const t = useTranslations();

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-heading font-black">{t.musicTitle}</h1>
        <p className="mt-4 text-lg text-gray-300">{t.musicSubtitle}</p>
      </div>

      <section className="mt-16">
        <h2 className="text-3xl font-heading font-bold mb-6 border-l-4 border-brand-primary pl-4">{t.musicSpotify}</h2>
        <div className="aspect-w-16 aspect-h-9 md:aspect-h-5 rounded-lg overflow-hidden shadow-2xl">
          <iframe
            style={{ borderRadius: '12px' }}
            src="https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator"
            width="100%"
            height="380"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Spotify Playlist Embed"
          ></iframe>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-heading font-bold mb-6 border-l-4 border-brand-primary pl-4">{t.musicSoundcloud}</h2>
        <div className="aspect-w-16 aspect-h-9 md:aspect-h-4 rounded-lg overflow-hidden shadow-2xl">
          <iframe
            width="100%"
            height="450"
            scrolling="no"
            frameBorder="no"
            allow="autoplay"
            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/1095944356&color=%2300f5d4&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
            title="SoundCloud Playlist Embed"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Music;
