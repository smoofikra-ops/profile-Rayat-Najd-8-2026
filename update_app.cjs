const fs = require('fs');

const appContent = `/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CoverSection } from './components/sections/CoverSection';
import { Section01About } from './components/sections/Section01About';
import { Section02WhyUs } from './components/sections/Section02WhyUs';
import { Section03Services } from './components/sections/Section03Services';
import { Section04Nurseries } from './components/sections/Section04Nurseries';
import { SectionCapabilities } from './components/sections/SectionCapabilities';
import { Section05Products } from './components/sections/Section05Products';
import { Section06Projects } from './components/sections/Section06Projects';
import { Section07Process } from './components/sections/Section07Process';
import { Section08Quality } from './components/sections/Section08Quality';
import { Section09Achievements } from './components/sections/Section09Achievements';
import { Section10Gallery } from './components/sections/Section10Gallery';
import { Section11Contact } from './components/sections/Section11Contact';
import { PdfGenerator } from './components/ui/PdfGenerator';
import { GridToggle } from './components/ui/GridToggle';
import { BotanicalBackground } from './components/ui/BotanicalBackground';

const CatalogSeparator = () => (
  <div className="w-full max-w-[210mm] mx-auto py-6 print:hidden flex items-center justify-center opacity-70">
    <div className="w-1/3 h-[1px] bg-gradient-to-r from-transparent to-brand-gold/60"></div>
    <div className="mx-6 text-brand-gold/80 text-xs tracking-[0.3em] uppercase">Section</div>
    <div className="w-1/3 h-[1px] bg-gradient-to-l from-transparent to-brand-gold/60"></div>
  </div>
);

export default function App() {
  // Centralized page numbering computation
  // Ensure that each section correctly expects its length and renders that many page components.
  const pageLengths = {
    about: 3,
    whyUs: 2,
    services: 2,
    nurseries: 2,
    capabilities: 9, // SectionCapabilities generates 9 pages
    products: 19,    // Section05Products generates 1 (cover) + 9 categories * 2 = 19 pages
    projects: 2,
    process: 2,
    quality: 2,
    achievements: 1,
    gallery: 1,
    contact: 1
  };

  let currentPage = 1;
  const pAbout = currentPage; currentPage += pageLengths.about;
  const pWhyUs = currentPage; currentPage += pageLengths.whyUs;
  const pServices = currentPage; currentPage += pageLengths.services;
  const pNurseries = currentPage; currentPage += pageLengths.nurseries;
  const pCapabilities = currentPage; currentPage += pageLengths.capabilities;
  const pProducts = currentPage; currentPage += pageLengths.products;
  const pProjects = currentPage; currentPage += pageLengths.projects;
  const pProcess = currentPage; currentPage += pageLengths.process;
  const pQuality = currentPage; currentPage += pageLengths.quality;
  const pAchievements = currentPage; currentPage += pageLengths.achievements;
  const pGallery = currentPage; currentPage += pageLengths.gallery;
  const pContact = currentPage; currentPage += pageLengths.contact;

  return (
    <div className="min-h-screen bg-brand-beige w-full overflow-x-hidden selection:bg-brand-olive selection:text-white font-sans text-brand-dark relative pb-16">
      <BotanicalBackground />
      
      <div id="catalog-root" className="w-full relative z-10 flex flex-col items-center">
        <CoverSection />
        <CatalogSeparator />
        <Section01About startPageNumber={pAbout} />
        <CatalogSeparator />
        <Section02WhyUs startPageNumber={pWhyUs} />
        <CatalogSeparator />
        <Section03Services startPageNumber={pServices} />
        <CatalogSeparator />
        <Section04Nurseries startPageNumber={pNurseries} />
        <CatalogSeparator />
        <SectionCapabilities startPageNumber={pCapabilities} />
        <CatalogSeparator />
        <Section05Products startPageNumber={pProducts} />
        <CatalogSeparator />
        <Section06Projects startPageNumber={pProjects} />
        <CatalogSeparator />
        <Section07Process startPageNumber={pProcess} />
        <CatalogSeparator />
        <Section08Quality startPageNumber={pQuality} />
        <CatalogSeparator />
        <Section09Achievements startPageNumber={pAchievements} />
        <CatalogSeparator />
        <Section10Gallery startPageNumber={pGallery} />
        <CatalogSeparator />
        <Section11Contact pageNumber={pContact} />
      </div>

      <PdfGenerator />
      <GridToggle />
    </div>
  );
}
`;

fs.writeFileSync('src/App.tsx', appContent);
