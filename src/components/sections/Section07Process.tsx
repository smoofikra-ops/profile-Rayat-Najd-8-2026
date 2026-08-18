import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText } from '../ui/Layouts';

export function Section07Process({ startPageNumber = 36 }: { startPageNumber?: number }) {
  const steps = [
    { en: "Consultation", ar: "الاستشارة", descEn: "Understanding client needs and vision.", descAr: "فهم احتياجات العميل ورؤيته." },
    { en: "Site Visit", ar: "زيارة الموقع", descEn: "Analyzing soil, climate, and topography.", descAr: "تحليل التربة والمناخ والتضاريس." },
    { en: "Planning", ar: "التخطيط", descEn: "Developing a strategic approach.", descAr: "تطوير نهج استراتيجي." },
    { en: "Design", ar: "التصميم", descEn: "Creating detailed landscape plans.", descAr: "إنشاء خطط مفصلة للمناظر الطبيعية." },
    { en: "Execution", ar: "التنفيذ", descEn: "Bringing the design to life.", descAr: "تحويل التصميم إلى واقع." },
    { en: "Quality Control", ar: "مراقبة الجودة", descEn: "Ensuring highest standards.", descAr: "ضمان أعلى المعايير." },
    { en: "Delivery", ar: "التسليم", descEn: "Handover of the completed project.", descAr: "تسليم المشروع المكتمل." },
    { en: "Maintenance", ar: "الصيانة", descEn: "Ongoing care and preservation.", descAr: "الرعاية والمحافظة المستمرة." }
  ];

  return (
    <>
      <Section className="bg-brand-beige border-b border-brand-warm/10" pageNumber={startPageNumber} bgType="pattern">
        <BilingualContainer className="mb-16">
           <EnglishContent>
              <EditableText as="h3" className="typo-eyebrow">Work Process</EditableText>
              <EditableText as="h2" className="typo-h1 text-left">How We Work</EditableText>
           </EnglishContent>
           <ArabicContent>
              <EditableText as="h3" className="typo-eyebrow font-arabic text-right">آلية العمل</EditableText>
              <EditableText as="h2" className="typo-h1 font-arabic text-right">كيف نعمل</EditableText>
           </ArabicContent>
        </BilingualContainer>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
           {steps.slice(0, 4).map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10 relative group">
                 <div className="w-16 h-16 rounded-full border border-brand-gold bg-brand-beige flex items-center justify-center text-brand-olive font-serif text-xl mb-6 shadow-3d group-hover:scale-110 transition-transform duration-500">
                    <span className="text-shadow-3d">{String(i + 1).padStart(2, '0')}</span>
                 </div>
                 <EditableText as="h4" className="typo-h4 mb-2">{step.en}</EditableText>
                 <EditableText as="p" className="typo-caption mb-4">{step.descEn}</EditableText>
                 <div className="w-full h-[1px] bg-brand-warm/20 mb-4"></div>
                 <EditableText as="h4" className="typo-h4 font-arabic mb-2" dir="rtl">{step.ar}</EditableText>
                 <EditableText as="p" className="typo-caption font-arabic" dir="rtl">{step.descAr}</EditableText>
              </div>
           ))}
        </div>
      </Section>
      <Section className="bg-brand-beige border-b border-brand-warm/10" pageNumber={startPageNumber + 1} bgType="pattern">
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
           {steps.slice(4, 8).map((step, i) => (
              <div key={i + 4} className="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10 relative group">
                 <div className="w-16 h-16 rounded-full border border-brand-gold bg-brand-beige flex items-center justify-center text-brand-olive font-serif text-xl mb-6 shadow-3d group-hover:scale-110 transition-transform duration-500">
                    <span className="text-shadow-3d">{String(i + 5).padStart(2, '0')}</span>
                 </div>
                 <EditableText as="h4" className="typo-h4 mb-2">{step.en}</EditableText>
                 <EditableText as="p" className="typo-caption mb-4">{step.descEn}</EditableText>
                 <div className="w-full h-[1px] bg-brand-warm/20 mb-4"></div>
                 <EditableText as="h4" className="typo-h4 font-arabic mb-2" dir="rtl">{step.ar}</EditableText>
                 <EditableText as="p" className="typo-caption font-arabic" dir="rtl">{step.descAr}</EditableText>
              </div>
           ))}
        </div>
      </Section>
    </>
  );
}
