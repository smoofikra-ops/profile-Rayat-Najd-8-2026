import React from 'react';
import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText } from '../ui/Layouts';

export function SectionCapabilities({ startPageNumber = 10 }: { startPageNumber?: number }) {
  const capabilities = [
    {
      en: "Landscape & Gardens",
      ar: "تنسيق المواقع والتشجير والحدائق",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-02.webp",
      descEn: "Comprehensive landscape architecture, urban open space greening, and commercial master-planned garden execution tailored to the environmental conditions of the Kingdom.",
      descAr: "تصميم وتنفيذ متكامل لمشاريع تنسيق المواقع والمساحات المفتوحة والحدائق الكبرى، بما يتواءم مع المعايير البيئية والمناخية في المملكة.",
      keyCapabilitiesEn: [
        "Master-planned landscape engineering",
        "Public realm and municipal green spaces",
        "Commercial and institutional landscape development"
      ],
      keyCapabilitiesAr: [
        "هندسة وتخطيط المساحات الخضراء الكبرى",
        "تخضير وتطوير المرافق العامة والبلدية",
        "تنفيذ حدائق المشاريع التجارية والمؤسسية"
      ]
    },
    {
      en: "Plant & Tree Supply",
      ar: "توريد النباتات والأشجار",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-05.webp",
      descEn: "Reliable bulk procurement and supply of acclimatized native and ornamental trees, shrubs, and groundcovers meeting rigorous project specifications.",
      descAr: "توريد موثوق وعالي الكفاءة للنباتات والأشجار المحلية والمستأنسة، والشجيرات، ومغطيات التربة وفق أعلى المواصفات الفنية المعتمدة للمشاريع.",
      keyCapabilitiesEn: [
        "Acclimatized drought-tolerant flora",
        "High-volume project procurement and staging",
        "Quality inspection and horticultural grading"
      ],
      keyCapabilitiesAr: [
        "نباتات مستأنسة ومقاومة للظروف المناخية",
        "توريد كميات ضخمة مع جاهزية التوريد المرحلي",
        "فحص الجودة والمطابقة للمواصفات الزراعية"
      ]
    },
    {
      en: "Nursery & Plant Production Capabilities",
      ar: "قدرات المشاتل والإنتاج النباتي",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-06.webp",
      descEn: "Modern nursery infrastructure and propagation facilities dedicated to mass production, seedling development, and plant conditioning for national greening demands.",
      descAr: "بنية تحتية متطورة للمشاتل ومرافق إكثار متقدمة مخصصة للإنتاج الكمي ورعاية الشتلات وتأهيل النباتات لتلبية متطلبات برامج التشجير الوطنية.",
      keyCapabilitiesEn: [
        "Extensive propagation and hardening zones",
        "Standardized soil and substrate preparation",
        "Controlled environment cultivation and monitoring"
      ],
      keyCapabilitiesAr: [
        "مساحات واسعة للإكثار والتقسية الميدانية",
        "تجهيز وتخصيب التربة والخلطات الزراعية المعيارية",
        "بيئات زراعية خاضعة للرقابة والتحكم البيئي"
      ]
    },
    {
      en: "Large-Scale Project Supply",
      ar: "التوريد للمشاريع الكبرى",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-08.webp",
      descEn: "Specialized supply chain and logistics capabilities engineered to support giga-projects, infrastructure developments, and government afforestation initiatives.",
      descAr: "سلاسل إمداد وخدمات لوجستية متخصصة لدعم المشاريع العملاقة ومشاريع البنية التحتية والمبادرات الحكومية لزيادة الغطاء النباتي.",
      keyCapabilitiesEn: [
        "Phased delivery schedules matching construction milestones",
        "Dedicated transport fleet and handling logistics",
        "Direct-to-site coordination with contractors and consultants"
      ],
      keyCapabilitiesAr: [
        "جداول توريد مرحلية متوافقة مع مراحل الإنجاز",
        "أسطول نقل متخصص ومجهز لضمان سلامة الشتلات",
        "تنسيق مباشر مع المقاولين والاستشاريين في الموقع"
      ]
    },
    {
      en: "Mature Tree Transportation & Transplantation",
      ar: "نقل وزراعة ونقل الأشجار الكبيرة",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/05-services/mature-tree-relocation/rayat-najd-mature-tree-relocation-01.webp",
      descEn: "Heavy-spec machinery and arboricultural methods for the safe extraction, rootball protection, heavy transport, and relocation of mature specimen trees.",
      descAr: "معدات متخصصة وكوادر فنية متقدمة لعمليات استخراج وتجهيز ونقل وزراعة الأشجار الكبيرة والمعمرة مع حماية المجموع الجذري.",
      keyCapabilitiesEn: [
        "Hydraulic root-balling and crane operations",
        "Arboricultural health assessment and pre-move conditioning",
        "Post-transplant stabilization and vitality monitoring"
      ],
      keyCapabilitiesAr: [
        "تجهيز المجموع الجذري والرفع الهيدروليكي المتخصص",
        "تقييم صحة الأشجار والتأهيل الزراعي قبل النقل",
        "تثبيت الأشجار والمتابعة الدقيقة لضمان نجاح الزراعة"
      ]
    },
    {
      en: "Urban Landscape Development",
      ar: "تطوير المشهد الحضري",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-09.webp",
      descEn: "Transforming urban corridors, highway medians, streetscapes, and civic plazas into sustainable green corridors that improve urban quality of life.",
      descAr: "تحسين وتطوير المشهد الحضري عبر تشجير الطرق والميادين والمحاور الحضرية لتعزيز جودة الحياة والحد من الانبعاثات الكربونية.",
      keyCapabilitiesEn: [
        "Civic streetscape and median greening",
        "Pedestrian walkway shaded corridors",
        "Microclimate moderation and urban heat island mitigation"
      ],
      keyCapabilitiesAr: [
        "تشجير الشوارع والمحاور الحضرية والجزر الوسطية",
        "إنشاء ممرات المشاة المظللة والواحات الحضرية",
        "تحسين المناخ المحلي وخفض درجات الحرارة الحضرية"
      ]
    },
    {
      en: "Irrigation Solutions",
      ar: "حلول وأنظمة الري",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-10.webp",
      descEn: "Deployment of water-efficient irrigation networks, automated control systems, and water distribution infrastructure for large-scale agricultural and landscaping projects.",
      descAr: "تصميم وتنفيذ شبكات الري الموفرة للمياه وأنظمة التحكم الآلي ومحطات الضخ المتقدمة للمشاريع الزراعية وتنسيق المواقع واسعة النطاق.",
      keyCapabilitiesEn: [
        "Water-efficient drip and low-flow irrigation networks",
        "Automated central control and telemetry systems",
        "Filtration, pumping, and hydraulic distribution layout"
      ],
      keyCapabilitiesAr: [
        "شبكات ري بالتنقيط ذات كفاءة مائية عالية",
        "أنظمة تحكم مركزي ومحابس أوتوماتيكية",
        "محطات ضخ وفلترة متوافقة مع طبيعة المشروع"
      ]
    },
    {
      en: "Landscape Maintenance",
      ar: "صيانة المسطحات الخضراء والمواقع",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-10.webp",
      descEn: "Comprehensive preventive maintenance programs covering agronomic health, tree pruning, integrated pest management, and irrigation maintenance for asset longevity.",
      descAr: "برامج صيانة وقائية وتشغيل شامل لضمان استدامة الغطاء النباتي، وتقليم الأشجار، والإدارة المتكاملة للآفات، وصيانة أنظمة الري.",
      keyCapabilitiesEn: [
        "Horticultural inspection and proactive care schedules",
        "Arboricultural pruning, shaping, and palm maintenance",
        "Soil enrichment, aeration, and nutritional management"
      ],
      keyCapabilitiesAr: [
        "برامج فحص زراعي دوري وجداول صيانة منتظمة",
        "تقليم وتهذيب الأشجار والنخيل وفق الأصول الفنية",
        "تحسين التربة والتسميد وبرامج التغذية النباتية"
      ]
    },
    {
      en: "Sustainability & Greening Initiatives",
      ar: "مبادرات الاستدامة والتشجير",
      bgImage: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/03-projects/environmental-sustainability/umm-shalfah-afforestation/rayat-najd-umm-shalfah-desert-afforestation-project-12.webp",
      descEn: "Strategic participation in desert rehabilitation, anti-desertification programs, and national afforestation campaigns supporting Saudi Vision 2030.",
      descAr: "مساهمة استراتيجية في مشاريع إعادة تأهيل الغطاء النباتي ومكافحة التصحر، ودعم مبادرات التشجير الوطنية ومستهدفات رؤية المملكة 2030.",
      keyCapabilitiesEn: [
        "Native desert ecosystem rehabilitation",
        "Afforestation planning for arid climates",
        "Long-term environmental biodiversity support"
      ],
      keyCapabilitiesAr: [
        "إعادة تأهيل النظم البيئية والمراعي الطبيعية",
        "تخطيط وتنفيذ برامج التشجير في البيئات الجافة",
        "تعزيز التنوع الحيوي النباتي والحفاظ على البيئة"
      ]
    }
  ];

  return (
    <>
      {capabilities.map((cap, index) => (
        <React.Fragment key={index}>
          <Section 
            className="bg-brand-forest !p-0" 
            pageNumber={startPageNumber + index}
          >
            <div className="relative w-full h-full min-h-[600px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  src={cap.bgImage} 
                  alt={cap.en} 
                  className="w-full h-full object-cover opacity-35 mix-blend-overlay filter contrast-125" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/80 to-brand-forest/60" />
              </div>

              <div className="relative z-10 w-full max-w-[1440px] mx-auto px-[70px] flex flex-col items-center justify-center">
                <div className="bg-black/40 backdrop-blur-md px-12 py-10 rounded-2xl border border-white/15 shadow-2xl w-full max-w-4xl text-center">
                  
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <span className="h-[1px] w-12 bg-brand-gold/60"></span>
                    <EditableText as="span" className="typo-eyebrow !text-brand-gold !tracking-[0.25em] !text-[11px]">
                      CORPORATE CAPABILITY 0{index + 1}
                    </EditableText>
                    <span className="h-[1px] w-12 bg-brand-gold/60"></span>
                  </div>

                  <div className="flex flex-col gap-4 mb-6">
                    <EditableText as="h2" className="typo-h1 !text-brand-beige tracking-wide drop-shadow-md !mb-0 !text-3xl lg:!text-4xl">
                      {cap.en}
                    </EditableText>
                    <EditableText as="h2" className="typo-h1 !text-brand-gold font-arabic drop-shadow-md !mb-0 !text-2xl lg:!text-3xl" dir="rtl">
                      {cap.ar}
                    </EditableText>
                  </div>

                  <div className="h-[1px] w-1/3 bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent mx-auto mb-6"></div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-8">
                    <div className="space-y-3">
                      <EditableText as="p" className="text-brand-beige/90 font-sans font-light tracking-wide text-xs leading-relaxed">
                        {cap.descEn}
                      </EditableText>
                      <ul className="space-y-1.5 pt-2 border-t border-white/10">
                        {cap.keyCapabilitiesEn.map((item, idx) => (
                          <li key={idx} className="text-brand-beige/80 text-[11px] flex items-start gap-2">
                            <span className="text-brand-gold mt-0.5 text-xs">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 text-right" dir="rtl">
                      <EditableText as="p" className="text-brand-beige/90 font-arabic font-light text-xs leading-relaxed">
                        {cap.descAr}
                      </EditableText>
                      <ul className="space-y-1.5 pt-2 border-t border-white/10">
                        {cap.keyCapabilitiesAr.map((item, idx) => (
                          <li key={idx} className="text-brand-beige/80 font-arabic text-[11px] flex items-start justify-start gap-2">
                            <span className="text-brand-gold mt-0.5 text-xs">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10 text-[10px] text-brand-gold/70 uppercase tracking-widest">
                    <span>Rayat Najd Projects</span>
                    <span className="font-arabic" dir="rtl">رايات نجد للمشاريع الكبرى</span>
                  </div>

                </div>
              </div>
            </div>
          </Section>
        </React.Fragment>
      ))}
    </>
  );
}
