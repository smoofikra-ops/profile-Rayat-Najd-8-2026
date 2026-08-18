import { Section, ImagePlaceholder, EditableText, BilingualContainer, EnglishContent, ArabicContent } from '../ui/Layouts';
import { useRef, useState, ChangeEvent } from 'react';
import { ImageIcon } from 'lucide-react';

function SectionDivider() {
  return (
    <div className="flex items-center justify-center w-full mb-8 opacity-80">
      <div className="h-[1px] bg-gradient-to-r from-transparent via-brand-gold/40 to-brand-gold/40 flex-1"></div>
      <div className="mx-6 text-brand-gold">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c4-4 8-8 8-14a8 8 0 1 0-16 0c0 6 4 10 8 14z"/>
            <path d="M12 22V12"/>
         </svg>
      </div>
      <div className="h-[1px] bg-gradient-to-l from-transparent via-brand-gold/40 to-brand-gold/40 flex-1"></div>
    </div>
  );
}

function ProductImagePlaceholder({ className = "" }: { className?: string }) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
       const url = URL.createObjectURL(file);
       setImageSrc(url);
    }
  }

  return (
    <div 
      className={`relative flex items-center justify-center bg-[#fcfcfc] border border-gray-100 cursor-pointer overflow-hidden group ${className}`}
      onClick={() => fileInputRef.current?.click()}
    >
       <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
       {imageSrc ? (
          <img src={imageSrc} alt="Product" className="absolute inset-0 w-full h-full object-cover z-0" />
       ) : (
          <div className="flex flex-col items-center justify-center p-6 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100 rounded-xl group-hover:scale-105 transition-transform duration-500 relative z-10">
             <ImageIcon className="w-8 h-8 text-gray-300 mb-2 drop-shadow-sm" strokeWidth={1} />
             <span className="text-[9px] uppercase tracking-[0.2em] text-gray-400 font-medium">Add Image</span>
          </div>
       )}
       {/* Subtle background pattern for premium feel */}
       <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
    </div>
  )
}

export function Section05Products({ startPageNumber = 10 }: { startPageNumber?: number }) {
const palmTrees = [
    { 
      titleEn: "Washingtonia filifera", 
      titleAr: "واشنطنيا فيليفيرا", 
      scientific: "نخل واشنطنيا filifera", 
      descEn: "A beautiful palm with a stout trunk, known for its cold tolerance.", 
      descAr: "نخلة جميلة ذات جذع قوي، معروفة بتحملها للبرد ومناسبة لمختلف البيئات."
    },
    { 
      titleEn: "Washingtonia robusta", 
      titleAr: "واشنطنيا روبوستا", 
      scientific: "نخل واشنطنيا روبوستا", 
      descEn: "A tall, slender palm fast-growing and popular in landscapes.", 
      descAr: "نخلة طويلة ونحيفة سريعة النمو وشائعة الاستخدام في تنسيق الحدائق والمشاريع." 
    },
    { 
      titleEn: "Washingtonia Palm", 
      titleAr: "نخل واشنطنيا", 
      scientific: "نخل واشنطنيا", 
      descEn: "Iconic palm trees perfect for lining streets and avenues.", 
      descAr: "أشجار نخيل مميزة مثالية لتزيين الشوارع والطرق وإضافة لمسة جمالية." 
    },
    { 
      titleEn: "Royal Palm", 
      titleAr: "نخل ملكي", 
      scientific: "نخل ملكي", 
      descEn: "A majestic palm with a smooth, gray trunk and a large crown.", 
      descAr: "نخلة مهيبة ذات جذع رمادي أملس وتاج كبير يضفي فخامة على المكان." 
    },
    { 
      titleEn: "Arabian Date Palm", 
      titleAr: "نخل التمر", 
      scientific: "نخل عربي", 
      descEn: "The classic date palm, essential for Middle Eastern landscapes and agriculture.", 
      descAr: "نخلة التمر الكلاسيكية، أساسية في المناظر الطبيعية والزراعة في الشرق الأوسط." 
    },
    { 
      titleEn: "American Washington Palm", 
      titleAr: "واشنطن أمريكي", 
      scientific: "نخل واشنطن امريكي", 
      descEn: "Hardy and adaptable palm suitable for various environments.", 
      descAr: "نخلة قوية وقابلة للتكيف ومناسبة لمختلف البيئات والظروف المناخية." 
    },
    { 
      titleEn: "Ornamental Palm", 
      titleAr: "نخيل الزينة", 
      scientific: "نخل منظر", 
      descEn: "Various ornamental palms used to enhance garden aesthetics.", 
      descAr: "أنواع مختلفة من نخيل الزينة تستخدم لتعزيز جماليات الحدائق وتنسيقها." 
    },
    { 
      titleEn: "Fan Palm", 
      titleAr: "نخل المروحة", 
      scientific: "نخل مروحه", 
      descEn: "Palms distinguished by their large, fan-shaped leaves.", 
      descAr: "نخيل يتميز بأوراقه الكبيرة على شكل مروحة، يضفي طابعاً استوائياً." 
    },
    { 
      titleEn: "Coconut Palm", 
      titleAr: "جوز الهند", 
      scientific: "نخل جوز الهند", 
      descEn: "Tropical palm known for its coconuts and distinct appearance.", 
      descAr: "نخلة استوائية معروفة بجوز الهند ومظهرها المميز، مناسبة للمناطق الدافئة." 
    }
  ];

  const categories = [
    { en: "Palm Trees", ar: "أشجار النخيل", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/palm-trees/rayat-najd-palm-tree-nursery-01.webp", count: 9, items: palmTrees },
    { en: "Shade Trees", ar: "أشجار الظل", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/trees/native-drought-tolerant/rayat-najd-native-drought-tolerant-tree-02.webp" },
    { en: "Native Trees", ar: "الأشجار المحلية", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/trees/native-drought-tolerant/rayat-najd-native-drought-tolerant-tree-03.webp" },
    { en: "Ornamental Trees", ar: "أشجار الزينة", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-01.webp" },
    { en: "Shrubs & Plants", ar: "الشجيرات والنباتات", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-02.webp" },
    { en: "Ground Covers", ar: "مغطيات التربة", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-03.webp" },
    { en: "Seasonal Plants", ar: "النباتات الموسمية", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-04.webp" },
    { en: "Desert Plants", ar: "نباتات صحراوية", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-05.webp" },
    { en: "Indoor Plants", ar: "نباتات داخلية", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-06.webp" },
    { en: "Outdoor Plants", ar: "نباتات خارجية", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-07.webp" },
    { en: "Climbing Plants", ar: "النباتات المتسلقة", img: "https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/mixed-nursery-stock/rayat-najd-young-nursery-stock-08.webp" },
  ];

  return (
    <div className="bg-brand-beige print:bg-transparent">
       <Section className="bg-white !mb-0 border-b border-brand-warm/10" pageNumber={startPageNumber} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/06-media-library/nursery-photography-al-hair/rayat-najd-al-hair-nursery-riyadh-04.webp">
          <BilingualContainer className="mb-16">
             <EnglishContent>
                <EditableText as="h3" className="typo-eyebrow">Nursery Products</EditableText>
                <EditableText as="h2" className="typo-h1 text-left">Plant Collection</EditableText>
                <div className="typo-body-en">
                   <EditableText as="p">
                     An exquisite selection of flora cultivated to the highest standards, ready to breathe life into any landscape.
                   </EditableText>
                </div>
             </EnglishContent>
             <ArabicContent>
                <EditableText as="h3" className="typo-eyebrow font-arabic text-right">منتجات المشتل</EditableText>
                <EditableText as="h2" className="typo-h1 font-arabic text-right">مجموعة النباتات</EditableText>
                <div className="typo-body-ar">
                   <EditableText as="p">
                     مجموعة رائعة من النباتات المزروعة وفقاً لأعلى المعايير، جاهزة لبث الحياة في أي منظر طبيعي.
                   </EditableText>
                </div>
             </ArabicContent>
          </BilingualContainer>
       </Section>

       {categories.map((cat, index) => {
         const catPageStart = startPageNumber + 1 + (index * 2);
         return (
           <div key={index}>
             <CategoryDivider en={cat.en} ar={cat.ar} img={cat.img} pageNum={catPageStart} />
             <Section pageNumber={catPageStart + 1} bgType="pattern">
                <SectionDivider />
                <div className="text-center mb-8">
                   <EditableText as="h3" className="typo-h3 mb-2">{cat.en}</EditableText>
                   <EditableText as="h3" className="typo-h3 font-arabic" dir="rtl">{cat.ar}</EditableText>
                </div>
                <div className="grid grid-cols-3 gap-3 h-[calc(100%-120px)]">
                   {cat.items ? cat.items.map((item, i) => (
                       <ProductCard 
                         key={i} 
                         categoryEn={cat.en} 
                         categoryAr={cat.ar} 
                         isSmall={true} 
                         titleEn={item.titleEn}
                         titleAr={item.titleAr}
                         scientific={item.scientific}
                         descEn={item.descEn}
                         descAr={item.descAr}
                       />
                   )) : Array.from({ length: 9 }).map((_, i) => (
                       <ProductCard key={i} categoryEn={cat.en} categoryAr={cat.ar} isSmall={true} />
                   ))}
                </div>
                <div className="flex justify-center mt-4">
                    <a href="https://wa.me/966553308786" target="_blank" rel="noopener noreferrer" className="bg-brand-forest text-brand-beige px-6 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-medium hover:bg-brand-olive transition-colors flex items-center gap-2 shadow-md hover:scale-105 active:scale-95 z-20 relative">
                       <span className="font-sans font-bold">More</span>
                       <span className="w-1 h-1 rounded-full bg-brand-gold"></span>
                       <span className="font-arabic font-bold">والمزيد</span>
                    </a>
                </div>
             </Section>
           </div>
         );
       })}
    </div>
  );
}

function CategoryDivider({ en, ar, img, pageNum }: { en: string, ar: string, img: string, pageNum: number }) {
  return (
    <Section className="bg-brand-forest !p-0" pageNumber={pageNum}>
        <div className="relative w-full h-full min-h-[600px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
               <ImagePlaceholder title={`${en} Cover`} specs="Upload Category Cover Image" className="w-full h-full opacity-40 mix-blend-overlay object-cover border-none !shadow-none" />
               <img src={img} alt="Background" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
            </div>
            <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 flex flex-col items-center justify-center text-center">
               <div className="bg-black/40 backdrop-blur-md px-12 py-8 rounded-3xl border border-white/20 shadow-2xl">
                 <EditableText as="h2" className="typo-h1 !text-brand-beige tracking-wide drop-shadow-lg !mb-4">{en}</EditableText>
                 <EditableText as="h2" className="typo-h1 !text-brand-gold font-arabic drop-shadow-lg !mb-0">{ar}</EditableText>
               </div>
            </div>
        </div>
    </Section>
  );
}

function ProductCard({ 
  categoryEn, 
  categoryAr, 
  isSmall,
  titleEn = "Product Name",
  titleAr = "اسم المنتج",
  scientific = "Scientific Name",
  descEn = "Product description placeholder. This area can accommodate details about the product's characteristics and care.",
  descAr = "نص مؤقت لوصف المنتج. يمكن أن تستوعب هذه المنطقة تفاصيل حول خصائص المنتج والعناية به."
}: { 
  key?: number | string,
  categoryEn: string, 
  categoryAr: string, 
  isSmall?: boolean,
  titleEn?: string,
  titleAr?: string,
  scientific?: string,
  descEn?: string,
  descAr?: string
}) {
  return (
    <div className={`flex flex-col bg-white border border-brand-warm/10 rounded-lg overflow-hidden group shadow-3d shadow-3d-hover transition-all duration-700 h-[calc(100%-1rem)] break-inside-avoid ${isSmall ? 'max-h-[240px]' : 'max-h-[300px]'}`}>
       <ProductImagePlaceholder className={`w-full flex-1 border-b border-brand-warm/10 ${isSmall ? 'min-h-[90px]' : 'min-h-[140px]'}`} />
       <div className={`${isSmall ? 'p-2.5' : 'p-4'} relative z-10 bg-white flex flex-col shrink-0`}>
          <div className="flex justify-between items-end mb-1">
             <EditableText as="h4" className={`typo-h4 font-bold ${isSmall ? 'text-xs' : 'text-sm'}`}>{titleEn}</EditableText>
             <EditableText as="h4" className={`typo-h4 font-bold font-arabic ${isSmall ? 'text-xs' : 'text-sm'}`} dir="rtl">{titleAr}</EditableText>
          </div>
          <EditableText as="p" className={`text-brand-olive ${isSmall ? 'text-[8px] mb-1' : 'text-[9px] mb-2'} italic font-serif text-center`}>{scientific}</EditableText>
          <div className={`grid grid-cols-1 gap-1 ${isSmall ? 'pt-1' : 'pt-2'} border-t border-brand-warm/10`}>
             <EditableText as="p" className={`${isSmall ? 'text-[7px]' : 'text-[9px]'} text-brand-dark/80 font-light leading-snug line-clamp-2`}>{descEn}</EditableText>
             <EditableText as="p" className={`${isSmall ? 'text-[7px]' : 'text-[9px]'} font-arabic text-brand-dark/80 font-light leading-snug line-clamp-2`} dir="rtl">{descAr}</EditableText>
          </div>
       </div>
    </div>
  );
}
