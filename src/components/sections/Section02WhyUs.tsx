import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText } from '../ui/Layouts';

export function Section02WhyUs({ startPageNumber = 4 }: { startPageNumber?: number }) {
  const capabilities = [
    { 
      titleEn: "Nursery Operations", 
      titleAr: "إدارة المشاتل", 
      descEn: "Extensive local production of diverse plant species adapted to the Saudi climate.",
      descAr: "إنتاج محلي واسع لأنواع نباتية متنوعة متكيفة مع المناخ السعودي.",
      image: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/palm-trees/rayat-najd-palm-tree-nursery-02.webp"
    },
    { 
      titleEn: "Landscape Engineering", 
      titleAr: "هندسة المناظر الطبيعية", 
      descEn: "Comprehensive design and execution of world-class urban greening projects.",
      descAr: "تصميم وتنفيذ شامل لمشاريع التخضير الحضري ذات المستوى العالمي.",
      image: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/02-website/backgrounds/rayat-najd-website-background-projects.webp"
    },
    { 
      titleEn: "Irrigation Systems", 
      titleAr: "أنظمة الري", 
      descEn: "Advanced, water-efficient irrigation solutions to ensure sustainability.",
      descAr: "حلول ري متقدمة وموفرة للمياه لضمان الاستدامة.",
      image: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-03.webp"
    },
    { 
      titleEn: "Operation & Maintenance", 
      titleAr: "التشغيل والصيانة", 
      descEn: "Dedicated teams ensuring the long-term health and beauty of green spaces.",
      descAr: "فرق متخصصة لضمان صحة وجمال المساحات الخضراء على المدى الطويل.",
      image: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/02-website/backgrounds/rayat-najd-website-background-trees.webp"
    },
    {
      titleEn: "Hardscaping & Design",
      titleAr: "تصميم الهاردسكيب",
      descEn: "Seamless integration of non-living elements like walkways and water features.",
      descAr: "دمج سلس للعناصر غير الحية مثل الممرات والمعالم المائية.",
      image: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-03.webp"
    },
    {
      titleEn: "Agricultural Consulting",
      titleAr: "الاستشارات الزراعية",
      descEn: "Expert guidance on soil health, plant selection, and sustainable practices.",
      descAr: "إرشادات الخبراء حول صحة التربة، واختيار النباتات، والممارسات المستدامة.",
      image: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-06.webp"
    }
  ];

  return (
    <>
      <Section className="bg-brand-beige border-b border-brand-warm/10" pageNumber={startPageNumber} bgType="leaves">
        <BilingualContainer className="mb-12 items-start">
          <EnglishContent>
            <EditableText as="h3" className="typo-eyebrow">Why Rayat Najd?</EditableText>
            <EditableText as="h2" className="typo-h1 text-left">Competitive Advantages</EditableText>
            <div className="typo-body-en">
               <EditableText as="p">
                 Rayat Najd is not just a service provider; we are partners in developing sustainable green infrastructure. Our unique blend of vast nursery resources, expert execution, and environmental stewardship makes us the premier choice for landscaping in the region.
               </EditableText>
            </div>
          </EnglishContent>
          <ArabicContent>
            <EditableText as="h3" className="typo-eyebrow font-arabic text-right">لماذا رايات نجد؟</EditableText>
            <EditableText as="h2" className="typo-h1 font-arabic text-right">مزايا تنافسية</EditableText>
            <div className="typo-body-ar">
               <EditableText as="p">
                 رايات نجد ليست مجرد مقدم خدمة؛ نحن شركاء في تطوير البنية التحتية الخضراء المستدامة. إن مزيجنا الفريد من موارد المشاتل الواسعة، والتنفيذ الخبير، والإشراف البيئي يجعلنا الخيار الأول لتنسيق الحدائق في المنطقة.
               </EditableText>
            </div>
          </ArabicContent>
        </BilingualContainer>

        <div className="grid grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Self-Sufficient Nurseries</EditableText>
               <EditableText as="p" className="typo-caption mb-6">We own and operate some of the largest nurseries, ensuring consistent quality and availability of plants for our projects.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">مشاتل ذاتية الاكتفاء</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">نمتلك وندير بعضاً من أكبر المشاتل، مما يضمن الجودة المستمرة وتوافر النباتات لمشاريعنا.</EditableText>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Expert Team</EditableText>
               <EditableText as="p" className="typo-caption mb-6">Our team consists of highly skilled agricultural engineers, landscape architects, and experienced horticulturists.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">فريق خبير</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">يتكون فريقنا من مهندسين زراعيين ذوي مهارات عالية، ومهندسي مناظر طبيعية، وخبراء بستنة.</EditableText>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Quality Standards</EditableText>
               <EditableText as="p" className="typo-caption mb-6">We adhere to rigorous international and local quality standards in all our landscaping and nursery operations.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">معايير الجودة</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">نلتزم بمعايير الجودة الدولية والمحلية الصارمة في جميع عمليات تنسيق الحدائق والمشاتل.</EditableText>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-3d border border-brand-warm/10">
               <EditableText as="h4" className="typo-h3">Environmental Commitment</EditableText>
               <EditableText as="p" className="typo-caption mb-6">Deeply committed to eco-friendly practices, water conservation, and promoting biodiversity in all projects.</EditableText>
               <EditableText as="h4" className="typo-h3 font-arabic" dir="rtl">الالتزام البيئي</EditableText>
               <EditableText as="p" className="typo-caption font-arabic" dir="rtl">ملتزمون بشدة بالممارسات الصديقة للبيئة، والحفاظ على المياه، وتعزيز التنوع البيولوجي في جميع المشاريع.</EditableText>
            </div>
        </div>
      </Section>

      <Section className="bg-brand-forest text-brand-beige border-y border-white/20 relative" pageNumber={startPageNumber + 1} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/palm-trees/rayat-najd-palm-tree-nursery-02.webp">
         <div className="absolute inset-0 bg-brand-forest/60 mix-blend-multiply"></div>
         <div className="relative z-10 w-full h-full flex flex-col justify-center px-16 py-12">
            
            <div className="mb-8 text-center">
               <EditableText as="h2" className="typo-h1 text-white mb-1 text-shadow-3d">Core Capabilities</EditableText>
               <EditableText as="h2" className="typo-h1 font-arabic text-brand-gold" dir="rtl">القدرات الأساسية</EditableText>
            </div>

            <div className="grid grid-cols-3 gap-6 w-full">
               {capabilities.map((cap, i) => (
                  <div key={i} className="flex flex-col bg-black/70 backdrop-blur-xl rounded-2xl overflow-hidden border border-brand-gold/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)] break-inside-avoid transition-transform hover:scale-105">
                      <div className="w-full h-24 relative shrink-0">
                         <img src={cap.image} alt={cap.titleEn} className="w-full h-full object-cover" crossOrigin="anonymous" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                      </div>
                      <div className="flex-1 flex flex-col p-4 justify-between relative z-10">
                         <div className="mb-3 text-left">
                            <EditableText as="h4" className="typo-h3 text-brand-gold mb-1 text-[13px] font-bold tracking-wide drop-shadow-md">{cap.titleEn}</EditableText>
                            <EditableText as="p" className="text-[10px] text-brand-beige/95 leading-snug">{cap.descEn}</EditableText>
                         </div>
                         <div className="mt-auto text-right border-t border-brand-gold/20 pt-3">
                            <EditableText as="h4" className="typo-h3 font-arabic text-brand-gold mb-1 text-[13px] font-bold drop-shadow-md" dir="rtl">{cap.titleAr}</EditableText>
                            <EditableText as="p" className="text-[10px] font-arabic text-brand-beige/95 leading-snug" dir="rtl">{cap.descAr}</EditableText>
                         </div>
                      </div>
                  </div>
               ))}
            </div>

         </div>
      </Section>
    </>
  );
}
