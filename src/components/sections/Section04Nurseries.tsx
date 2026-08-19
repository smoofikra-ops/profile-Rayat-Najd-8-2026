import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText, ImagePlaceholder } from '../ui/Layouts';

export function Section04Nurseries({ startPageNumber = 8 }: { startPageNumber?: number }) {
  return (
    <>
      <Section className="bg-brand-beige border-b border-brand-warm/10" pageNumber={startPageNumber} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-12.webp">
        <BilingualContainer className="mb-12 items-start">
          <EnglishContent>
            <EditableText as="h3" className="typo-eyebrow">Nurseries</EditableText>
            <EditableText as="h2" className="typo-h1 text-left">Nursery Overview</EditableText>
            <div className="typo-body-en">
               <EditableText as="p">
                 Our state-of-the-art nurseries are the heart of Rayat Najd. Spanning over extensive areas, they are equipped with the latest agricultural technologies to ensure optimal plant growth and health.
               </EditableText>
            </div>
          </EnglishContent>
          <ArabicContent>
            <EditableText as="h3" className="typo-eyebrow font-arabic text-right">المشاتل</EditableText>
            <EditableText as="h2" className="typo-h1 font-arabic text-right">نظرة عامة على المشتل</EditableText>
            <div className="typo-body-ar">
               <EditableText as="p">
                 مشاتلنا المتطورة هي قلب رايات نجد. تمتد على مساحات شاسعة، وهي مجهزة بأحدث التقنيات الزراعية لضمان النمو الأمثل وصحة النباتات.
               </EditableText>
            </div>
          </ArabicContent>
        </BilingualContainer>

        <div className="grid grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Production Capacity</EditableText>
               <EditableText as="p" className="typo-caption mb-6">Millions of plants produced annually, catering to mega projects across the Kingdom.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">الطاقة الإنتاجية</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">إنتاج ملايين النباتات سنوياً، لتلبية احتياجات المشاريع الضخمة في جميع أنحاء المملكة.</EditableText>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Plant Production</EditableText>
               <EditableText as="p" className="typo-caption mb-6">Diverse range of species including shade trees, ornamentals, native plants, and seasonal flowers.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">الإنتاج النباتي</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">مجموعة متنوعة من الأنواع بما في ذلك أشجار الظل ونباتات الزينة والنباتات المحلية والزهور الموسمية.</EditableText>
            </div>
        </div>
      </Section>

      <Section className="bg-brand-light border-b border-brand-warm/10" pageNumber={startPageNumber + 1} bgType="leaves">
         <div className="grid grid-cols-2 gap-8 h-full">
            <div className="bg-white p-8 rounded-2xl shadow-3d border border-brand-warm/10 flex flex-col justify-center">
               <EditableText as="h4" className="typo-h3 mb-4">Supply Services & Logistics</EditableText>
               <EditableText as="p" className="typo-body-en mb-8">
                  A robust supply chain and specialized logistics fleet ensure the safe and timely delivery of our plants to project sites anywhere in Saudi Arabia. We utilize climate-controlled transport to maintain plant vitality.
               </EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic mb-4" dir="rtl">خدمات التوريد والخدمات اللوجستية</EditableText>
               <EditableText as="p" className="typo-body-ar" dir="rtl">
                  تضمن سلسلة التوريد القوية وأسطول الخدمات اللوجستية المتخصص التسليم الآمن وفي الوقت المناسب لنباتاتنا إلى مواقع المشاريع في أي مكان في المملكة العربية السعودية. نحن نستخدم النقل الذي يتم التحكم في مناخه للحفاظ على حيوية النبات.
               </EditableText>
            </div>
            <div className="h-full rounded-2xl overflow-hidden shadow-3d border border-brand-warm/10 bg-white p-2">
               <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-01.webp" alt="Logistics" className="w-full h-full object-cover border-none" />
            </div>
         </div>
      </Section>
    </>
  );
}
