import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText } from '../ui/Layouts';

export function Section08Quality({ startPageNumber = 38 }: { startPageNumber?: number }) {
  return (
    <>
      <Section className="bg-white border-b border-brand-warm/10" pageNumber={startPageNumber} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-05.webp">
        <BilingualContainer className="mb-12 items-start">
          <EnglishContent>
            <EditableText as="h3" className="typo-eyebrow">Quality & Sustainability</EditableText>
            <EditableText as="h2" className="typo-h1 text-left">Our Commitment</EditableText>
            <div className="typo-body-en">
               <EditableText as="p">
                 At Rayat Najd, quality and sustainability are not just buzzwords; they are the core principles that guide every decision we make and every project we undertake.
               </EditableText>
            </div>
          </EnglishContent>
          <ArabicContent>
            <EditableText as="h3" className="typo-eyebrow font-arabic text-right">الجودة والاستدامة</EditableText>
            <EditableText as="h2" className="typo-h1 font-arabic text-right">التزامنا</EditableText>
            <div className="typo-body-ar">
               <EditableText as="p">
                 في رايات نجد، الجودة والاستدامة ليستا مجرد كلمات طنانة؛ إنها المبادئ الأساسية التي توجه كل قرار نتخذه وكل مشروع نقوم به.
               </EditableText>
            </div>
          </ArabicContent>
        </BilingualContainer>

        <div className="grid grid-cols-2 gap-8 mt-12">
            <div className="bg-brand-light p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Quality Assurance</EditableText>
               <EditableText as="p" className="typo-caption mb-6">Implementing strict ISO standards across all operations, from nursery propagation to final landscape installation.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">ضمان الجودة</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">تطبيق معايير الأيزو الصارمة عبر جميع العمليات، من إكثار المشاتل إلى التركيب النهائي للمناظر الطبيعية.</EditableText>
            </div>
            <div className="bg-brand-light p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Environmental Stewardship</EditableText>
               <EditableText as="p" className="typo-caption mb-6">Utilizing organic fertilizers, advanced water-saving irrigation, and promoting biodiversity.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">الإشراف البيئي</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">استخدام الأسمدة العضوية والري المتقدم الموفر للمياه وتعزيز التنوع البيولوجي.</EditableText>
            </div>
        </div>
      </Section>

      <Section className="bg-brand-beige border-b border-brand-warm/10" pageNumber={startPageNumber + 1} bgType="leaves">
         <div className="grid grid-cols-2 gap-8 mt-4">
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10 text-center flex flex-col items-center justify-center">
               <div className="w-16 h-16 border-2 border-brand-gold rounded-full flex items-center justify-center mb-6">
                 <span className="text-brand-gold font-bold">2030</span>
               </div>
               <EditableText as="h4" className="typo-h2">Saudi Vision 2030</EditableText>
               <EditableText as="p" className="typo-body-en mb-6">Aligning our strategic goals to support the Kingdom's environmental and quality of life objectives.</EditableText>
               <EditableText as="h4" className="typo-h2 font-arabic" dir="rtl">رؤية السعودية 2030</EditableText>
               <EditableText as="p" className="typo-body-ar mb-6" dir="rtl">مواءمة أهدافنا الاستراتيجية لدعم أهداف المملكة البيئية وجودة الحياة.</EditableText>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10 text-center flex flex-col items-center justify-center">
               <div className="w-16 h-16 border-2 border-brand-forest rounded-full flex items-center justify-center mb-6">
                 <span className="text-brand-forest font-bold">SGI</span>
               </div>
               <EditableText as="h4" className="typo-h2">Saudi Green Initiative</EditableText>
               <EditableText as="p" className="typo-body-en mb-6">Actively participating in the massive afforestation campaigns to combat desertification.</EditableText>
               <EditableText as="h4" className="typo-h2 font-arabic" dir="rtl">مبادرة السعودية الخضراء</EditableText>
               <EditableText as="p" className="typo-body-ar mb-6" dir="rtl">المشاركة الفعالة في حملات التشجير الضخمة لمكافحة التصحر.</EditableText>
            </div>
         </div>
      </Section>
    </>
  );
}
