
import React from 'react';
import { useTranslations } from '../context/localization';

const PressKit: React.FC = () => {
  const t = useTranslations();

  return (
    <div className="bg-gray-900/50">
        <div className="container mx-auto px-6 py-20">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-5xl font-heading font-black">{t.pressKitTitle}</h1>
                <p className="mt-4 text-lg text-gray-300">{t.pressKitSubtitle}</p>

                <div className="mt-10">
                    <a 
                    href="#" // Placeholder link for the downloadable file
                    download 
                    className="inline-flex items-center gap-3 bg-brand-primary text-brand-dark font-bold text-lg py-4 px-10 rounded-lg hover:bg-opacity-80 transition-all duration-300"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    {t.pressKitDownloadButton}
                    </a>
                </div>
            </div>

            <div className="mt-20 max-w-2xl mx-auto bg-brand-dark p-8 rounded-lg border border-gray-700">
                <h2 className="text-2xl font-bold font-heading mb-6 text-center">{t.pressKitContentsTitle}</h2>
                <ul className="space-y-3 text-gray-300">
                    {t.pressKitContents.map((item: string, index: number) => (
                    <li key={index} className="flex items-start">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 mt-1 text-brand-primary flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{item}</span>
                    </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  );
};

export default PressKit;
