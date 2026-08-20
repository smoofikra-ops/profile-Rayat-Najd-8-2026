import { Section, BilingualContainer, EnglishContent, ArabicContent, EditableText, ImagePlaceholder } from '../ui/Layouts';

export function Section11Contact({ pageNumber = 44 }: { pageNumber?: number }) {
  return (
    <Section className="bg-brand-beige !mb-0" pageNumber={pageNumber} bgType="pattern" bgImage="https://nmolabs-cdn.b-cdn.net/Rayat-najd/04-products/palm-trees/rayat-najd-palm-tree-nursery-04.webp">
         <BilingualContainer className="items-start">
            <EnglishContent>
               <EditableText as="h3" className="typo-eyebrow">Get in Touch</EditableText>
               <EditableText as="h2" className="typo-h1 text-left" style={{ fontSize: '30px' }}>Contact Rayat Najd</EditableText>

               <div className="space-y-8 font-sans font-light text-brand-dark/90 text-base mt-12">
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                     </div>
                     <div>
                        <EditableText as="p" className="text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">Headquarters</EditableText>
                        <EditableText as="p" className="leading-relaxed font-medium">King Fahd Branch Road, Al Olaya<br/>Riyadh, Saudi Arabia</EditableText>
                        <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-brand-gold uppercase text-[10px] font-bold tracking-widest hover:text-brand-forest transition-colors flex items-center gap-2 mt-1">
                           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                           View on Map
                        </a>
                     </div>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                     </div>
                     <div>
                        <EditableText as="p" className="text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">Phone</EditableText>
                        <EditableText as="p" className="font-medium text-base">+966 11 XXX XXXX</EditableText>
                     </div>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                     </div>
                     <div>
                        <EditableText as="p" className="text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">Email</EditableText>
                        <EditableText as="p" className="font-medium text-base">info@rayatnajd.com</EditableText>
                     </div>
                  </div>
                  <div className="flex items-center gap-6">
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
                     </div>
                     <div>
                        <EditableText as="p" className="text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">Website</EditableText>
                        <EditableText as="a" href="https://rayatnajd.com" className="font-medium text-base hover:text-brand-gold transition-colors inline-block">rayatnajd.com</EditableText>
                     </div>
                  </div>
               </div>
            </EnglishContent>

            <ArabicContent>
               <EditableText as="h3" className="typo-eyebrow font-arabic text-right">تواصل معنا</EditableText>
               <EditableText as="h2" className="typo-h1 font-arabic text-right" style={{ fontSize: '32px' }}>اتصل برايات نجد</EditableText>

               <div className="space-y-8 font-arabic font-light text-brand-dark/90 text-base mt-12">
                  <div className="flex items-center justify-end gap-6">
                     <div className="text-right">
                        <EditableText as="p" className="font-sans text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">المقر الرئيسي</EditableText>
                        <EditableText as="p" className="leading-relaxed font-medium">طريق الملك فهد الفرعي، العليا<br/>الرياض، المملكة العربية السعودية</EditableText>
                        <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-brand-gold uppercase text-[10px] font-bold tracking-widest hover:text-brand-forest transition-colors flex items-center justify-end gap-2 font-sans mt-1">
                           عرض على الخريطة
                           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        </a>
                     </div>
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                     </div>
                  </div>
                  <div className="flex items-center justify-end gap-6">
                     <div className="text-right">
                        <EditableText as="p" className="font-sans text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">الهاتف</EditableText>
                        <EditableText as="p" dir="ltr" className="text-right font-sans font-medium text-base">+966 11 XXX XXXX</EditableText>
                     </div>
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                     </div>
                  </div>
                  <div className="flex items-center justify-end gap-6">
                     <div className="text-right">
                        <EditableText as="p" className="font-sans text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">البريد الإلكتروني</EditableText>
                        <EditableText as="p" className="font-sans font-medium text-base">info@rayatnajd.com</EditableText>
                     </div>
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                     </div>
                  </div>
                  <div className="flex items-center justify-end gap-6">
                     <div className="text-right">
                        <EditableText as="p" className="font-sans text-xs uppercase tracking-widest text-brand-dark/50 mb-1 font-semibold">الموقع الإلكتروني</EditableText>
                        <EditableText as="a" href="https://rayatnajd.com" className="font-sans font-medium text-base hover:text-brand-gold transition-colors inline-block">rayatnajd.com</EditableText>
                     </div>
                     <div className="w-14 h-14 border border-brand-warm/20 rounded-full flex items-center justify-center shrink-0 text-brand-olive bg-white shadow-3d icon-shadow-3d">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
                     </div>
                  </div>
               </div>
            </ArabicContent>
         </BilingualContainer>

         <div className="mt-20 flex flex-col items-center justify-center gap-6">
            <div className="w-32 h-32 rounded-full flex items-center justify-center bg-white shadow-[0_5px_20px_rgba(0,0,0,0.1)] border-2 border-brand-warm/30 overflow-hidden relative transition-transform duration-500 hover:scale-105 hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)]">
               <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/01-brand/logo/rayatnajd-logo.png" alt="Rayat Najd Logo" className="w-[75%] h-[75%] object-contain" />
            </div>
            <div className="w-40 h-40 border border-brand-warm/20 bg-white p-3 shadow-3d rounded-xl">
               <img src="https://nmolabs-cdn.b-cdn.net/Rayat-najd/02-website/utility/rayat-najd-website-qr-code-01.png" alt="QR Code" className="w-full h-full border-none bg-white object-contain" />
            </div>
            <div className="flex gap-16 text-center">
               <EditableText as="div" className="text-brand-dark/50 text-[10px] font-sans uppercase tracking-widest leading-relaxed">
                  Digital<br/>Business Card
               </EditableText>
               <EditableText as="div" className="text-brand-dark/50 text-[11px] font-arabic leading-relaxed" dir="rtl">
                  البطاقة<br/>الرقمية
               </EditableText>
            </div>
         </div>
         
         {/* Footer copyright */}
         <div className="mt-32 pt-12 border-t border-brand-warm/10 text-center font-sans text-xs tracking-widest text-brand-dark/40 uppercase">
            © {new Date().getFullYear()} Rayat Najd. All rights reserved.
         </div>
    </Section>
  );
}
