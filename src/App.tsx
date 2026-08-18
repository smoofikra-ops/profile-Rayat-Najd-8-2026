/**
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
  return (
    <div className="min-h-screen bg-brand-beige w-full overflow-x-hidden selection:bg-brand-olive selection:text-white font-sans text-brand-dark relative pb-16">
      <BotanicalBackground />
      <div id="catalog-root" className="w-full relative z-10 flex flex-col items-center">
        <CoverSection />
        <CatalogSeparator />
        <Section01About startPageNumber={1} />
        <CatalogSeparator />
        <Section02WhyUs startPageNumber={4} />
        <CatalogSeparator />
        <Section03Services startPageNumber={6} />
        <CatalogSeparator />
        <Section04Nurseries startPageNumber={8} />
        <CatalogSeparator />
        <SectionCapabilities startPageNumber={10} />
        <CatalogSeparator />
        <Section05Products startPageNumber={19} />
        <CatalogSeparator />
        <Section06Projects startPageNumber={41} />
        <CatalogSeparator />
        <Section07Process startPageNumber={43} />
        <CatalogSeparator />
        <Section08Quality startPageNumber={45} />
        <CatalogSeparator />
        <Section09Achievements startPageNumber={47} />
        <CatalogSeparator />
        <Section10Gallery startPageNumber={48} />
        <CatalogSeparator />
        <Section11Contact pageNumber={49} />
      </div>
      <PdfGenerator />
      <GridToggle />
    </div>
  );
}
