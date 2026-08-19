import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText, ImagePlaceholder } from '../ui/Layouts';

export function Section06Projects({ startPageNumber = 32 }: { startPageNumber?: number }) {
  const projectTypes = [
    { en: "Government Projects", ar: "المشاريع الحكومية" },
    { en: "Municipality Projects", ar: "مشاريع الأمانات والبلديات" },
    { en: "Villa Projects", ar: "مشاريع الفلل" },
    { en: "Palaces", ar: "القصور" },
    { en: "Hotels", ar: "الفنادق" },
    { en: "Parks", ar: "الحدائق" },
    { en: "Residential Communities", ar: "المجمعات السكنية" },
    { en: "Commercial Centers", ar: "المراكز التجارية" },
    { en: "Sports Facilities", ar: "المرافق الرياضية" }
  ];

  return (
    <>
      <Section className="bg-brand-forest border-b border-white/20" pageNumber={startPageNumber} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-09.webp">
        <div className="absolute inset-0 bg-brand-forest/90 mix-blend-multiply"></div>
        <div className="relative z-10">
          <BilingualContainer className="mb-16">
             <EnglishContent>
                <EditableText as="h3" className="typo-eyebrow">Portfolio</EditableText>
                <EditableText as="h2" className="typo-h1 text-left text-white">Our Projects</EditableText>
                <div className="typo-body-en !text-brand-beige/80">
                   <EditableText as="p">
                     A showcase of our commitment to excellence, transforming visions into living, breathing landscapes across diverse sectors.
                   </EditableText>
                </div>
             </EnglishContent>
             <ArabicContent>
                <EditableText as="h3" className="typo-eyebrow font-arabic text-right">محفظة الأعمال</EditableText>
                <EditableText as="h2" className="typo-h1 font-arabic text-right text-white">مشاريعنا</EditableText>
                <div className="typo-body-ar !text-brand-beige/80">
                   <EditableText as="p">
                     معرض لالتزامنا بالتميز، وتحويل الرؤى إلى مناظر طبيعية حية تتنفس في مختلف القطاعات.
                   </EditableText>
                </div>
             </ArabicContent>
          </BilingualContainer>
        </div>
      </Section>
      <Section className="bg-brand-light" pageNumber={startPageNumber + 1} bgType="leaves">
        <div className="grid grid-cols-3 gap-3 h-[calc(100%-80px)]">
           {projectTypes.map((pt, i) => (
               <ProjectCard key={i} titleEn={pt.en} titleAr={pt.ar} />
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

function ProjectCard({ titleEn, titleAr }: { key?: number | string, titleEn: string, titleAr: string }) {
  return (
    <div className="group relative overflow-hidden bg-white flex flex-col rounded-xl shadow-3d border border-brand-warm/10 h-full max-h-[220px] break-inside-avoid">
       <div className="h-32 overflow-hidden relative border-b border-brand-warm/10 shrink-0">
          <ImagePlaceholder title={titleEn} specs="Upload Project Image" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 border-none !shadow-none rounded-none" />
       </div>
       <div className="p-4 flex flex-col justify-center flex-grow text-center">
          <EditableText as="h3" className="typo-h4 font-bold text-xs">{titleEn}</EditableText>
          <EditableText as="h3" className="typo-h4 font-bold font-arabic text-xs mt-1" dir="rtl">{titleAr}</EditableText>
       </div>
    </div>
  );
}
