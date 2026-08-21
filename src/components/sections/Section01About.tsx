import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText, ImagePlaceholder } from '../ui/Layouts';

export function Section01About({ startPageNumber = 1 }: { startPageNumber?: number }) {
  return (
    <>
      <Section className="bg-brand-beige relative border-b border-brand-warm/10" pageNumber={startPageNumber} bgType="leaves" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/02-website/backgrounds/rayat-najd-website-background-about.webp">
        <div className="text-center mt-12 mb-16">
          <EditableText as="h3" className="typo-eyebrow">About Rayat Najd</EditableText>
          <EditableText as="h3" className="typo-eyebrow font-arabic mt-2" dir="rtl">نبذة عن رايات نجد</EditableText>
          <EditableText as="h2" className="typo-h1 text-center mt-4">Company Overview</EditableText>
        </div>
        <BilingualContainer>
           <EnglishContent>
              <EditableText as="h2" className="typo-h2 text-left">
                Pioneering sustainable landscapes for a greener tomorrow.
              </EditableText>
              <div className="typo-body-en space-y-[18px]">
                <EditableText as="p">
                  Welcome to Rayat Najd, where our passion for the environment meets unparalleled expertise in landscaping and nursery production. Since our inception, we have been dedicated to transforming arid spaces into lush, sustainable environments that enhance the quality of life and reflect the natural beauty of Saudi Arabia.
                </EditableText>
                <EditableText as="p">
                  Our commitment aligns seamlessly with the ambitious goals of Saudi Vision 2030, particularly the Green Saudi Initiative. We are proud to be at the forefront of this ecological transformation, delivering world-class landscaping solutions for mega-developments, royal projects, and urban greening initiatives.
                </EditableText>
              </div>
           </EnglishContent>
           <ArabicContent>
              <EditableText as="h2" className="typo-h2 font-arabic text-right">
                ريادة في تنسيق الحدائق المستدامة لمستقبل أكثر خضرة.
              </EditableText>
              <div className="typo-body-ar space-y-[18px]">
                <EditableText as="p">
                  مرحباً بكم في رايات نجد، حيث يلتقي شغفنا بالبيئة مع خبرتنا الاستثنائية في تنسيق الحدائق وإنتاج المشاتل. منذ تأسيسنا، كرسنا جهودنا لتحويل المساحات القاحلة إلى بيئات خضراء مستدامة تعزز جودة الحياة وتعكس الجمال الطبيعي للمملكة العربية السعودية.
                </EditableText>
                <EditableText as="p">
                  يتوافق التزامنا بشكل وثيق مع الأهداف الطموحة لرؤية المملكة 2030، وتحديداً مبادرة السعودية الخضراء. نحن فخورون بأن نكون في طليعة هذا التحول البيئي، ونقدم حلولاً عالمية المستوى لتنسيق الحدائق للمشاريع الكبرى، والمشاريع الملكية، ومبادرات التخضير الحضري.
                </EditableText>
              </div>
           </ArabicContent>
        </BilingualContainer>
      </Section>

      <Section className="bg-brand-light border-b border-brand-warm/10" pageNumber={startPageNumber + 1} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-10.webp">
        <BilingualContainer className="mb-12 items-start">
          <EnglishContent>
            <EditableText as="h3" className="typo-eyebrow">About Rayat Najd</EditableText>
            <EditableText as="h2" className="typo-h1 text-left">Chairman Message</EditableText>
            <div className="typo-body-en">
               <EditableText as="p">
                 "It is with great pride that I present Rayat Najd, a company built on a profound respect for our natural environment and a commitment to sustainable development. Our journey has been guided by a vision to create landscapes that not only beautify but also sustain and endure."
               </EditableText>
            </div>
            <p className="mt-8 font-medium text-brand-dark text-left">
              <EditableText as="span">Abdullah Al-Najd</EditableText><br/>
              <EditableText as="span" className="text-xs text-brand-olive tracking-widest uppercase mt-1 block">Chief Executive Officer</EditableText>
            </p>
          </EnglishContent>
          <ArabicContent>
            <EditableText as="h3" className="typo-eyebrow font-arabic text-right">عن رايات نجد</EditableText>
            <EditableText as="h2" className="typo-h1 font-arabic text-right">رسالة رئيس مجلس الإدارة</EditableText>
            <div className="typo-body-ar">
               <EditableText as="p">
                 "إنه لمن دواعي فخري العظيم أن أقدم لكم رايات نجد، وهي شركة بنيت على احترام عميق لبيئتنا الطبيعية والالتزام بالتنمية المستدامة. لقد تم توجيه رحلتنا من خلال رؤية لخلق مناظر طبيعية لا تجمل فقط بل تدوم وتستمر."
               </EditableText>
            </div>
             <p className="mt-8 font-medium text-brand-dark text-right">
              <EditableText as="span">عبدالله النجد</EditableText><br/>
              <EditableText as="span" className="text-xs text-brand-olive tracking-widest uppercase mt-1 block">الرئيس التنفيذي</EditableText>
            </p>
          </ArabicContent>
        </BilingualContainer>
        <div className="w-full h-80 relative shadow-3d overflow-hidden rounded-xl border border-brand-warm/20 mt-12 bg-white p-2">
            <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-07.webp" alt="Chairman or Executive View" className="w-full h-full object-cover rounded-lg" />
        </div>
      </Section>

      <Section className="bg-white border-b border-brand-warm/10" pageNumber={startPageNumber + 2} bgType="pattern">
        <div className="flex flex-col h-full">
           <div className="flex justify-center mb-12">
               <div className="w-64 h-32 relative bg-white border border-brand-warm/10 shadow-3d rounded-xl p-4 flex items-center justify-center">
                   <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/12-shared-assets/government-partner-logos/rayat-najd-partner-logo-06.png" alt="Vision 2030" className="w-full h-full object-contain filter grayscale mix-blend-multiply opacity-80" />
               </div>
           </div>
           
           <BilingualContainer className="flex-grow">
               <EnglishContent>
                  <EditableText as="h3" className="typo-eyebrow">Our Direction</EditableText>
                  <EditableText as="h2" className="typo-h1 text-left">Vision & Mission</EditableText>
                  
                  <div className="mt-8 space-y-8">
                     <div>
                        <EditableText as="h4" className="typo-h3 text-shadow-3d">Vision 2030 Alignment</EditableText>
                        <div className="typo-body-en">
                           <EditableText as="p">We are fully committed to the Saudi Vision 2030 and the Green Saudi Initiative, actively contributing to environmental sustainability and the expansion of green spaces across the Kingdom.</EditableText>
                        </div>
                     </div>
                     <div>
                        <EditableText as="h4" className="typo-h3 text-shadow-3d">Our Vision</EditableText>
                        <div className="typo-body-en">
                           <EditableText as="p">To be the leading landscaping and nursery company in the region, recognized for our environmental stewardship and innovative approach to sustainable urban development.</EditableText>
                        </div>
                     </div>
                     <div>
                        <EditableText as="h4" className="typo-h3 text-shadow-3d">Our Mission</EditableText>
                        <div className="typo-body-en">
                           <EditableText as="p">To deliver innovative and sustainable landscape solutions that exceed client expectations while protecting the ecosystem and enhancing the natural beauty of Saudi Arabia.</EditableText>
                        </div>
                     </div>
                  </div>
               </EnglishContent>

               <ArabicContent>
                  <EditableText as="h3" className="typo-eyebrow font-arabic text-right">توجهنا</EditableText>
                  <EditableText as="h2" className="typo-h1 font-arabic text-right">الرؤية والرسالة</EditableText>
                  
                  <div className="mt-8 space-y-8">
                     <div>
                        <EditableText as="h4" className="typo-h3 font-arabic text-right text-shadow-3d">مواكبة رؤية 2030</EditableText>
                        <div className="typo-body-ar text-right">
                           <EditableText as="p">نحن ملتزمون تماماً برؤية المملكة 2030 ومبادرة السعودية الخضراء، ونساهم بشكل فعال في الاستدامة البيئية وتوسيع المساحات الخضراء في جميع أنحاء المملكة.</EditableText>
                        </div>
                     </div>
                     <div>
                        <EditableText as="h4" className="typo-h3 font-arabic text-right text-shadow-3d">رؤيتنا</EditableText>
                        <div className="typo-body-ar text-right">
                           <EditableText as="p">أن نكون الشركة الرائدة في مجال تنسيق الحدائق والمشاتل في المنطقة، والمعترف بها لالتزامنا البيئي ونهجنا المبتكر في التنمية الحضرية المستدامة.</EditableText>
                        </div>
                     </div>
                     <div>
                        <EditableText as="h4" className="typo-h3 font-arabic text-right text-shadow-3d">رسالتنا</EditableText>
                        <div className="typo-body-ar text-right">
                           <EditableText as="p">تقديم حلول مبتكرة ومستدامة لتنسيق الحدائق تفوق توقعات العملاء مع حماية النظام البيئي وتعزيز الجمال الطبيعي للمملكة العربية السعودية.</EditableText>
                        </div>
                     </div>
                  </div>
               </ArabicContent>
           </BilingualContainer>
        </div>
      </Section>
    </>
  );
}
