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
            className="w-full h-full object-cover opacity-100"
          />
          {/* A gradient overlay to ensure text is always readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-forest/90 via-brand-forest/60 to-brand-forest/90 mix-blend-multiply"></div>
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
            <div className="w-56 h-56 md:w-64 md:h-64 rounded-full flex items-center justify-center mb-10 bg-white shadow-[0_15px_50px_rgba(0,0,0,0.6)] relative group overflow-hidden border-4 border-brand-gold z-30 transition-all duration-700 hover:shadow-[0_15px_60px_rgba(202,160,82,0.4)] hover:scale-105">
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold/10 to-transparent rounded-full z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
               <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/01-brand/logo/rayatnajd-logo.png" alt="Rayat Najd Logo" className="w-[75%] h-[75%] object-contain relative z-10 transition-transform duration-700 group-hover:scale-110 drop-shadow-sm" />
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
