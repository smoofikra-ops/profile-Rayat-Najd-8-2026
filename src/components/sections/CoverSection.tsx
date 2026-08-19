import { motion } from 'motion/react';
import { EditableText, ImagePlaceholder } from '../ui/Layouts';

export function CoverSection() {
  return (
    <section className="relative w-[210mm] h-[297mm] mx-auto flex items-center justify-center bg-brand-forest overflow-hidden shrink-0 shadow-2xl mb-8 print:my-0 print:mb-0 print:shadow-none print:border-none print:h-[297mm] print:page-break-after-always">
       {/* Background Image - Urban Afforestation */}
      <div className="absolute inset-0 z-0">
          <img 
            src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/hero-selects/rayat-najd-hero-banner-nursery-01.webp" 
            alt="Urban Afforestation Background" 
            className="w-full h-full object-cover opacity-20 filter contrast-125 mix-blend-overlay"
          />
          {/* A gradient overlay to ensure text is always readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-forest/60 via-brand-forest/40 to-brand-forest/80 mix-blend-multiply"></div>
      </div>

      {/* Decorative Corner Trees */}
      
      {/* Top Left: Washingtonia Palm */}
      <div 
        className="absolute top-0 left-0 w-[500px] h-[500px] z-10 pointer-events-none opacity-80"
        style={{ WebkitMaskImage: 'radial-gradient(circle at top left, black 20%, transparent 70%)', maskImage: 'radial-gradient(circle at top left, black 20%, transparent 70%)' }}
      >
         <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/palm-trees/rayat-najd-palm-tree-nursery-03.webp" alt="Washingtonia Palm" className="w-full h-full object-cover" />
      </div>

      {/* Top Right: Orange Trees */}
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] z-10 pointer-events-none opacity-80"
        style={{ WebkitMaskImage: 'radial-gradient(circle at top right, black 20%, transparent 70%)', maskImage: 'radial-gradient(circle at top right, black 20%, transparent 70%)' }}
      >
         <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/02-website/backgrounds/rayat-najd-website-background-trees.webp" alt="Orange Tree" className="w-full h-full object-cover" />
      </div>

      {/* Bottom Left: Lavender */}
      <div 
        className="absolute bottom-0 left-0 w-[500px] h-[500px] z-10 pointer-events-none opacity-80"
        style={{ WebkitMaskImage: 'radial-gradient(circle at bottom left, black 20%, transparent 70%)', maskImage: 'radial-gradient(circle at bottom left, black 20%, transparent 70%)' }}
      >
         <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/02-website/backgrounds/rayat-najd-website-background-services.webp" alt="Lavender" className="w-full h-full object-cover" />
      </div>

      {/* Bottom Right: Yucca / Agave */}
      <div 
        className="absolute bottom-0 right-0 w-[500px] h-[500px] z-10 pointer-events-none opacity-80"
        style={{ WebkitMaskImage: 'radial-gradient(circle at bottom right, black 20%, transparent 70%)', maskImage: 'radial-gradient(circle at bottom right, black 20%, transparent 70%)' }}
      >
         <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-05.webp" alt="Yucca" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-20 w-full px-[70px] flex flex-col items-center justify-center text-center">
         <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.2, ease: "easeOut" }}
           className="mb-12 relative flex flex-col items-center"
         >
            {/* Logo Image Placeholder */}
            <div className="w-56 h-56 rounded-full flex items-center justify-center mb-10 bg-white shadow-[0_0_40px_rgba(0,0,0,0.5)] relative group overflow-visible border-4 border-brand-gold z-30">
               <ImagePlaceholder
                  title="Upload Logo"
                  specs="Click to add logo"
                  className="w-full h-full rounded-full border-none !shadow-none"
               />
            </div>
            
            <EditableText as="h2" className="text-brand-beige font-arabic text-6xl md:text-7xl mb-4 font-normal text-shadow-3d">رايات نجد</EditableText>
            <EditableText as="h3" className="text-brand-beige font-sans text-5xl md:text-6xl font-medium tracking-[0.2em] uppercase text-shadow-3d">Rayat Najd</EditableText>
         </motion.div>

         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 1 }}
           className="flex flex-col items-center justify-center gap-6 mt-12 w-full"
         >
            <EditableText as="p" className="text-brand-gold font-sans text-sm tracking-[0.3em] uppercase text-shadow-3d">Landscaping Excellence</EditableText>
            <div className="w-24 h-[2px] bg-brand-gold/70 shrink-0 shadow-3d"></div>
            <EditableText as="p" className="text-brand-gold font-arabic text-xl font-normal text-shadow-3d" dir="rtl">التميز في تنسيق الحدائق</EditableText>
         </motion.div>
      </div>
    </section>
  );
}
