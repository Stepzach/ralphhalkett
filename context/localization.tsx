
import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'en' | 'es';

// FIX: Export the LanguageContextType interface.
export interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Record<string, any>;
}

const translationsData = {
  en: {
    navHome: 'Home',
    navGallery: 'Gallery',
    navMusic: 'Music',
    navContact: 'Contact',
    navPressKit: 'Press Kit',
    homeTitle: "Ralph Halkett",
    homeSubtitle: "Crafting Sonic Journeys",
    homeBioTitle: "About Ralph",
    homeBioText: "A passionate DJ hailing from the vibrant club scenes of Ibiza, Ralph Halkett has been captivating audiences for over a decade. Known for his eclectic mix of deep house, techno, and melodic undertones, he creates an unforgettable atmosphere that resonates with every soul on the dance floor.",
    instagramFeedTitle: "Latest on Instagram",
    galleryTitle: "Gallery",
    galleryPhotos: "Photos",
    galleryVideos: "Videos",
    musicTitle: "Music",
    musicSubtitle: "Listen to my latest mixes and tracks.",
    musicSpotify: "Latest on Spotify",
    musicSoundcloud: "Mixes on SoundCloud",
    contactTitle: "Get In Touch",
    contactSubtitle: "For bookings, collaborations, or press inquiries.",
    contactBookingTitle: "Bookings & Management",
    contactBookingText: "Reach out to my team for availability and rates. Let's create an unforgettable event together.",
    contactBookingButton: "Send an Email",
    contactSocialTitle: "Connect on Socials",
    contactSocialText: "Follow my journey and send me a message directly on Instagram.",
    contactSocialButton: "DM on Instagram",
    pressKitTitle: "Electronic Press Kit (EPK)",
    pressKitSubtitle: "All the essentials for promoters and media in one place.",
    pressKitDownloadButton: "Download EPK (.zip)",
    pressKitContentsTitle: "What's Inside:",
    pressKitContents: [
      "Official Bio (Short & Long versions)",
      "High-Resolution Press Photos",
      "Official Logos & Branding Assets",
      "Technical Rider",
      "Stage Plot",
      "Selection of recent mixes"
    ],
    footerText: "© 2024 Ralph Halkett. All Rights Reserved."
  },
  es: {
    navHome: 'Inicio',
    navGallery: 'Galería',
    navMusic: 'Música',
    navContact: 'Contacto',
    navPressKit: 'Kit de Prensa',
    homeTitle: "Ralph Halkett",
    homeSubtitle: "Creando Viajes Sónicos",
    homeBioTitle: "Sobre Ralph",
    homeBioText: "Un DJ apasionado proveniente de la vibrante escena de clubes de Ibiza, Ralph Halkett ha estado cautivando al público durante más de una década. Conocido por su ecléctica mezcla de deep house, techno y matices melódicos, crea una atmósfera inolvidable que resuena con cada alma en la pista de baile.",
    instagramFeedTitle: "Último en Instagram",
    galleryTitle: "Galería",
    galleryPhotos: "Fotos",
    galleryVideos: "Videos",
    musicTitle: "Música",
    musicSubtitle: "Escucha mis últimas mezclas y pistas.",
    musicSpotify: "Lo último en Spotify",
    musicSoundcloud: "Mezclas en SoundCloud",
    contactTitle: "Ponte en Contacto",
    contactSubtitle: "Para contrataciones, colaboraciones o consultas de prensa.",
    contactBookingTitle: "Contrataciones y Management",
    contactBookingText: "Contacta a mi equipo para disponibilidad y tarifas. Creemos juntos un evento inolvidable.",
    contactBookingButton: "Enviar un Correo",
    contactSocialTitle: "Conecta en Redes Sociales",
    contactSocialText: "Sigue mi viaje y envíame un mensaje directamente en Instagram.",
    contactSocialButton: "DM en Instagram",
    pressKitTitle: "Kit de Prensa Electrónico (EPK)",
    pressKitSubtitle: "Todo lo esencial para promotores y medios en un solo lugar.",
    pressKitDownloadButton: "Descargar EPK (.zip)",
    pressKitContentsTitle: "Contenido:",
    pressKitContents: [
      "Biografía Oficial (versiones corta y larga)",
      "Fotos de Prensa en Alta Resolución",
      "Logotipos y Activos de Marca Oficiales",
      "Rider Técnico",
      "Plano de Escenario",
      "Selección de mezclas recientes"
    ],
    footerText: "© 2024 Ralph Halkett. Todos los derechos reservados."
  }
};

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    translations: translationsData[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslations = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslations must be used within a LanguageProvider');
  }
  return context.translations;
};