import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText, ImagePlaceholder } from '../ui/Layouts';

export function Section10Gallery({ startPageNumber = 41 }: { startPageNumber?: number }) {
  const images = [
    { title: "Nurseries", titleAr: "المشاتل", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-04.webp" },
    { title: "Projects", titleAr: "المشاريع", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-03.webp" },
    { title: "Trees", titleAr: "الأشجار", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/trees/rayat-najd-tree-sapling-nursery-01.webp" },
    { title: "Plants", titleAr: "النباتات", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-10.webp" },
    { title: "Sustainability", titleAr: "الاستدامة", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-13.webp" },
    { title: "Maintenance", titleAr: "الصيانة", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-07.webp" },
    { title: "Hardscaping", titleAr: "الهاردسكيب", specs: "Upload Gallery Image" },
    { title: "Irrigation", titleAr: "الري", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-11.webp" },
    { title: "Palms", titleAr: "النخيل", src: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/palm-trees/rayat-najd-palm-tree-nursery-03.webp" }
  ];

  return (
    <>
      <Section className="bg-brand-light border-b border-brand-warm/10" pageNumber={startPageNumber} bgType="pattern">
        <BilingualContainer className="mb-12 items-start">
          <EnglishContent>
            <EditableText as="h3" className="typo-eyebrow">Gallery</EditableText>
            <EditableText as="h2" className="typo-h1 text-left">Visual Showcase</EditableText>
          </EnglishContent>
          <ArabicContent>
            <EditableText as="h3" className="typo-eyebrow font-arabic text-right">المعرض</EditableText>
            <EditableText as="h2" className="typo-h1 font-arabic text-right">عرض مرئي</EditableText>
          </ArabicContent>
        </BilingualContainer>
        <div className="grid grid-cols-3 gap-3 h-[calc(100%-80px)]">
            {images.map((img, i) => (
               <div key={i} className="relative group overflow-hidden rounded-xl shadow-3d border border-brand-warm/10 bg-white break-inside-avoid max-h-[160px]">
                  {img.src ? (
                    <img src={img.src} alt={img.title} className="w-full h-full object-cover border-none rounded-none transition-transform duration-1000 group-hover:scale-110" />
                  ) : (
                    <ImagePlaceholder title={img.title} specs={img.specs} className="w-full h-full object-cover border-none !shadow-none rounded-none transition-transform duration-1000 group-hover:scale-110" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/90 via-brand-forest/20 to-transparent flex items-end p-4">
                     <div className="w-full flex justify-between items-end">
                        <EditableText as="h4" className="typo-image-label text-white text-[10px]">{img.title}</EditableText>
                        <EditableText as="h4" className="typo-image-label text-white font-arabic text-[10px]" dir="rtl">{img.titleAr}</EditableText>
                     </div>
                  </div>
               </div>
            ))}
        </div>
        <div className="flex justify-center mt-6">
            <a href="https://wa.me/966553308786" target="_blank" rel="noopener noreferrer" className="bg-brand-forest text-brand-beige px-6 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-medium hover:bg-brand-olive transition-colors flex items-center gap-2 shadow-md hover:scale-105 active:scale-95 z-20 relative">
               <span className="font-sans font-bold">More</span>
               <span className="w-1 h-1 rounded-full bg-brand-gold"></span>
               <span className="font-arabic font-bold">والمزيد</span>
            </a>
        </div>
      </Section>
    </>
  );
}
