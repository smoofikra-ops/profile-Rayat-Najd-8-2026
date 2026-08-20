import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText, ImagePlaceholder } from '../ui/Layouts';

export function Section09Achievements({ startPageNumber = 40 }: { startPageNumber?: number }) {
  const achievements = [
    { num: "XX+", labelEn: "Years of Experience", labelAr: "سنوات من الخبرة" },
    { num: "XXX+", labelEn: "Completed Projects", labelAr: "المشاريع المنجزة" },
    { num: "XX+", labelEn: "Expert Team Members", labelAr: "أعضاء الفريق الخبراء" },
    { num: "XX+", labelEn: "Partnerships", labelAr: "شراكات استراتيجية" }
  ];

  return (
    <Section className="bg-brand-forest text-brand-beige border-y border-white/20 relative" pageNumber={startPageNumber} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-14.webp">
      <div className="absolute inset-0 bg-brand-forest/60 mix-blend-multiply"></div>
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-[70px] py-[80px]">
        <BilingualContainer className="mb-10">
           <EnglishContent>
              <EditableText as="h3" className="typo-eyebrow text-white/80">Our Impact</EditableText>
              <EditableText as="h2" className="typo-h1 text-left text-white mb-2">Achievements</EditableText>
           </EnglishContent>
           <ArabicContent>
              <EditableText as="h3" className="typo-eyebrow font-arabic text-right text-white/80">تأثيرنا</EditableText>
              <EditableText as="h2" className="typo-h1 font-arabic text-right text-white mb-2">الإنجازات</EditableText>
           </ArabicContent>
        </BilingualContainer>

        <div className="flex flex-col gap-4 w-full max-w-4xl mx-auto">
           {achievements.map((ach, i) => (
              <div key={i} className="flex flex-row items-center justify-between bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-[0_4px_24px_rgba(0,0,0,0.1)]">
                  <div className="flex-1 flex flex-col items-center px-4 text-center">
                     <EditableText as="div" className="text-3xl font-bold text-white font-serif drop-shadow-md mb-1">{ach.num}</EditableText>
                     <EditableText as="div" className="text-sm font-medium text-white/90">{ach.labelEn}</EditableText>
                  </div>
                  <div className="w-[1px] h-12 bg-white/20"></div>
                  <div className="flex-1 flex flex-col items-center px-4 text-center">
                     <EditableText as="div" className="text-3xl font-bold text-white font-serif drop-shadow-md mb-1 opacity-0 select-none pointer-events-none">{ach.num}</EditableText>
                     <EditableText as="div" className="text-sm font-medium font-arabic text-white/90">{ach.labelAr}</EditableText>
                  </div>
              </div>
           ))}
        </div>
      </div>
    </Section>
  );
}
