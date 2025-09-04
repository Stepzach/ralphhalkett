
import React from 'react';
import { useTranslations } from '../context/localization';

const ContactCard: React.FC<{
  title: string;
  text: string;
  buttonText: string;
  href: string;
  icon: React.ReactNode;
}> = ({ title, text, buttonText, href, icon }) => (
  <div className="bg-gray-900/50 p-8 rounded-lg border border-gray-700 text-center flex flex-col items-center shadow-lg hover:border-brand-primary transition-colors duration-300">
    <div className="text-brand-primary mb-4">{icon}</div>
    <h3 className="text-2xl font-bold font-heading mb-3">{title}</h3>
    <p className="text-gray-400 mb-6 flex-grow">{text}</p>
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-auto bg-brand-primary text-brand-dark font-bold py-3 px-8 rounded-lg hover:bg-opacity-80 transition-all duration-300 w-full sm:w-auto"
    >
      {buttonText}
    </a>
  </div>
);

const Contact: React.FC = () => {
  const t = useTranslations();

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-heading font-black">{t.contactTitle}</h1>
        <p className="mt-4 text-lg text-gray-300">{t.contactSubtitle}</p>
      </div>

      <div className="mt-16 max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <ContactCard
          title={t.contactBookingTitle}
          text={t.contactBookingText}
          buttonText={t.contactBookingButton}
          href="mailto:bookings@ralphhalkett.com"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>}
        />
        <ContactCard
          title={t.contactSocialTitle}
          text={t.contactSocialText}
          buttonText={t.contactSocialButton}
          href="https://ig.me/m/ralphhalkett"
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>}
        />
      </div>
    </div>
  );
};

export default Contact;
