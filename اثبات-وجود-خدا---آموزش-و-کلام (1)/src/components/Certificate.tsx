import React from "react";
import { Award, Printer, ShieldCheck, Sparkles, BookOpen, Star } from "lucide-react";

interface CertificateProps {
  username: string;
  totalScoreAverage: number;
}

export default function Certificate({ username, totalScoreAverage }: CertificateProps) {
  const handlePrint = () => {
    window.print();
  };

  const todayFarsi = new Date().toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const serialNumber = `BRH-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="space-y-6 animate-fade-in" id="certificate-root">
      {/* Non-printable explanation bar */}
      <div className="bg-gradient-to-l from-amber-950/20 to-slate-900 border border-slate-850 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 print:hidden">
        <div>
          <h2 className="text-xl font-serif font-bold text-amber-100 flex items-center gap-2">
            <Award className="h-6 w-6 text-amber-400" />
            کارنامه یقین و گواهینامه تخصصی برهان
          </h2>
          <p className="text-xs text-slate-400 mt-1">شما با طی کردن موفقیت‌آمیز تمام ۴۸ جلسه، به تخصص در الهیات و کلام عقلانی نائل آمده‌اید.</p>
        </div>
        <button
          onClick={handlePrint}
          className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-md flex items-center gap-1.5 text-xs shrink-0"
        >
          <Printer className="h-4 w-4" />
          <span>چاپ / ذخیره نسخه فیزیکی سند</span>
        </button>
      </div>

      {/* Actual Certificate Layout */}
      <div className="bg-stone-900 border-[16px] border-amber-900/60 p-6 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden text-stone-100 font-serif print:border-amber-900 print:bg-stone-900 print:text-stone-100 mx-auto max-w-4xl">
        {/* Subtle decorative background watermarks */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
          <Award className="h-96 w-96 text-amber-400" />
        </div>

        {/* Certificate inner border */}
        <div className="border border-amber-500/30 p-6 md:p-8 rounded-xl space-y-8 relative">
          
          {/* Header decorative seals */}
          <div className="flex justify-between items-center border-b border-amber-500/20 pb-4">
            <span className="text-[10px] md:text-xs text-amber-500/60 font-mono tracking-widest">{serialNumber}</span>
            <div className="flex flex-col items-center">
              <span className="text-amber-400 font-serif font-bold text-lg tracking-wider">مَجْمعُ الْبُرْهٰان</span>
              <span className="text-[9px] text-stone-400 font-sans tracking-tight">مکتب تخصصی عقاید و الهیات شیعی</span>
            </div>
            <span className="text-[10px] md:text-xs text-amber-500/60 font-mono">{todayFarsi}</span>
          </div>

          {/* Certificate Title */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center p-2 rounded-full bg-amber-950/40 border border-amber-500/30 text-amber-400">
              <Star className="h-6 w-6" />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold tracking-wide bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">
              گواهی‌نامه تخصص در الهیات عقلانی
            </h1>
            <p className="text-[11px] md:text-xs text-stone-400 font-sans tracking-wide">مصوب شورای معارف کلامی مدرسه برهان</p>
          </div>

          {/* Core content */}
          <div className="text-center space-y-6 max-w-2xl mx-auto my-6">
            <p className="text-xs md:text-sm text-stone-300 leading-relaxed font-sans">
              بدین‌وسیله گواهی می‌شود که اندیشمند متفکر و حقیقت‌جوی گران‌قدر:
            </p>
            
            <div className="border-b-2 border-dashed border-amber-500/30 pb-2 max-w-md mx-auto">
              <span className="text-xl md:text-2xl font-bold text-amber-300 font-serif">{username}</span>
            </div>

            <p className="text-xs md:text-sm text-stone-300 leading-relaxed text-justify font-sans">
              پس از همت مضاعف و تلاشی خستگی‌ناپذیر در تالارهای اندیشه‌ورزی مکتب برهان، با موفقیت تمامی <strong>۴۸ جلسه علمی، فلسفی و کلامی</strong> را از سر گذرانده، براهین ده‌گانه اثبات خداوند متعال را به عقل تفصیلی فهمیده و به درجه یقین عقلانی و رفع کامل شبهات کلامی نائل گشته‌اند.
            </p>
          </div>

          {/* Achievement stats */}
          <div className="flex justify-center gap-8 md:gap-16 py-4 bg-stone-950/40 border border-amber-500/10 rounded-2xl max-w-lg mx-auto">
            <div className="text-center">
              <span className="text-[10px] text-stone-400 block font-sans">تعداد جلسات گذرانده:</span>
              <span className="text-lg font-serif font-bold text-amber-400">۴۸ جلسه کامپایل شده</span>
            </div>
            <div className="border-l border-amber-500/20"></div>
            <div className="text-center">
              <span className="text-[10px] text-stone-400 block font-sans">میانگین تراز علمی آزمون‌ها:</span>
              <span className="text-lg font-serif font-bold text-emerald-400">٪ {totalScoreAverage.toFixed(1)}</span>
            </div>
            <div className="border-l border-amber-500/20"></div>
            <div className="text-center">
              <span className="text-[10px] text-stone-400 block font-sans">مرتبه علمی نهایی:</span>
              <span className="text-lg font-serif font-bold text-amber-300">موحد یقین‌مدار</span>
            </div>
          </div>

          {/* Signatures */}
          <div className="flex justify-around items-center pt-8 border-t border-amber-500/20">
            <div className="text-center space-y-1">
              <span className="text-[10px] text-stone-500 block font-sans">مهر و تأیید مدرسه:</span>
              <div className="h-14 flex items-center justify-center text-amber-500/35 relative">
                <ShieldCheck className="h-12 w-12" />
                <span className="absolute text-[8px] text-amber-400/50 font-mono tracking-tighter">VERIFIED</span>
              </div>
              <span className="text-[10px] text-stone-400 block">مجمع الهیاتی برهان</span>
            </div>

            <div className="text-center space-y-1">
              <span className="text-[10px] text-stone-500 block font-sans">تأیید شورای عالی فلسفه:</span>
              <div className="h-14 flex items-center justify-center font-serif italic text-amber-400/40 text-sm">
                ملاصدرا شیرازی
              </div>
              <span className="text-[10px] text-stone-400 block">صدرالحکماء مجمع</span>
            </div>

            <div className="text-center space-y-1 font-sans">
              <span className="text-[10px] text-stone-500 block">تأیید کلامی و منطقی:</span>
              <div className="h-14 flex items-center justify-center font-serif italic text-amber-400/40 text-sm">
                بوعلی سینا
              </div>
              <span className="text-[10px] text-stone-400 block">حکیم منطق برهان</span>
            </div>
          </div>

          {/* Footer warning */}
          <div className="text-center text-[10px] text-stone-500 font-sans">
            «مدرک تخصص الهیات عقلانی مجمع برهان، نشانه اهتمام و درخشش فکری دارنده سند در براهین یقین الهی است.»
          </div>
        </div>
      </div>
    </div>
  );
}
