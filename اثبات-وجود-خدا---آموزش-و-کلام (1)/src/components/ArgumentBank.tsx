import React, { useState } from "react";
import { BookOpen, AlertCircle, HelpCircle, ArrowLeft, Landmark, Sparkles, User, HelpCircle as HelpIcon } from "lucide-react";
import { argumentBank, ArgumentItem } from "../data/extra_data";

interface ArgumentBankProps {
  onAskSupport: (argName: string, objection: string, answer: string) => void;
}

export default function ArgumentBank({ onAskSupport }: ArgumentBankProps) {
  const [selectedArg, setSelectedArg] = useState<ArgumentItem | null>(null);

  return (
    <div className="space-y-6 animate-fade-in" id="argument-bank-root">
      <div className="bg-gradient-to-l from-amber-950/40 to-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-amber-950 rounded-2xl border border-amber-800">
            <Landmark className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-amber-100">بانک جامع براهین اثبات خدا</h2>
            <p className="text-xs md:text-sm text-slate-400">تحلیل عمیق صوری، منطقی و معرفت‌شناختی براهین بزرگ فلسفی جهان تشیع و غرب</p>
          </div>
        </div>
      </div>

      {!selectedArg ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {argumentBank.map((arg) => (
            <div 
              key={arg.id}
              onClick={() => setSelectedArg(arg)}
              className="bg-slate-900/80 border border-slate-800/80 hover:border-amber-500/50 p-5 rounded-2xl cursor-pointer transition-all hover:shadow-lg hover:shadow-black/50 group"
            >
              <h3 className="text-base font-serif font-bold text-amber-300 group-hover:text-amber-200 transition-colors mb-2">
                {arg.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4">
                {arg.definition}
              </p>
              <div className="flex justify-between items-center pt-3 border-t border-slate-800 text-[11px] text-slate-500">
                <span>مبتنی بر عقل نظری</span>
                <span className="text-amber-400/80 group-hover:text-amber-400 font-bold transition-colors">مشاهده تحلیل جزئی ←</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl animate-fade-in">
          {/* Header */}
          <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
            <button 
              onClick={() => setSelectedArg(null)}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 font-bold transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 transform rotate-180" />
              <span>بازگشت به لیست براهین</span>
            </button>
            <span className="text-[11px] bg-amber-950/80 text-amber-400 border border-amber-800 px-3 py-1 rounded-full font-serif">
              تحلیل تخصصی کلامی
            </span>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-amber-200 mb-2">{selectedArg.name}</h3>
              <p className="text-sm text-slate-300 leading-relaxed text-justify bg-slate-950/40 p-4 rounded-xl border border-slate-850">{selectedArg.definition}</p>
            </div>

            {/* Premise & Syllogism */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-850">
                <h4 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-1.5">
                  <BookOpen className="h-4.5 w-4.5" />
                  مقدمات برهان (صغری و کبری)
                </h4>
                <ul className="space-y-3">
                  {selectedArg.premises.map((p, i) => (
                    <li key={i} className="text-xs md:text-sm text-slate-300 flex gap-2 leading-relaxed">
                      <span className="font-bold text-emerald-400">{i + 1}.</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-850">
                <h4 className="text-sm font-bold text-amber-400 mb-3 flex items-center gap-1.5">
                  <Sparkles className="h-4.5 w-4.5" />
                  قالب صوری استدلال (Syllogism)
                </h4>
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center font-serif text-sm text-amber-300/95 leading-loose italic">
                  {selectedArg.syllogism}
                </div>
                <div className="mt-4">
                  <span className="text-[10px] text-slate-500 block">فلاسفه و تقریرکنندگان کلیدی:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {selectedArg.philosophers.map((phil, i) => (
                      <span key={i} className="text-[10px] bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-md border border-slate-700">
                        {phil}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Variations */}
            <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-850/80">
              <h4 className="text-sm font-bold text-slate-300 mb-2">تقریرهای معروف این برهان:</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {selectedArg.variations.map((v, i) => (
                  <div key={i} className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 leading-relaxed">
                    {v}
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & Limits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl">
                <span className="text-xs font-bold text-emerald-400 block mb-1">نقاط قوت معرفتی:</span>
                <p className="text-xs text-slate-300 leading-relaxed text-justify">{selectedArg.strengthsAndLimits.strengths}</p>
              </div>
              <div className="bg-red-950/10 border border-red-900/20 p-4 rounded-xl">
                <span className="text-xs font-bold text-red-400 block mb-1">قلمرو و محدوده اثبات:</span>
                <p className="text-xs text-slate-300 leading-relaxed text-justify">{selectedArg.strengthsAndLimits.limits}</p>
              </div>
            </div>

            {/* Objections & Answers */}
            <div className="space-y-4 pt-4 border-t border-slate-850">
              <h4 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
                <AlertCircle className="h-4.5 w-4.5 text-amber-500" />
                شبهات وارده به این برهان و پاسخ‌های متقن
              </h4>
              <div className="space-y-3">
                {selectedArg.objections.map((obj, i) => (
                  <div key={i} className="bg-slate-950 p-5 rounded-2xl border border-slate-850/60 space-y-3">
                    <div className="flex items-start gap-2 text-red-400/90 font-serif text-xs md:text-sm">
                      <HelpIcon className="h-4 w-4 shrink-0 mt-0.5" />
                      <div>
                        <strong>اشکال {i + 1}:</strong> {obj.objection}
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-emerald-400/90 text-xs md:text-sm pl-4">
                      <span className="text-xs bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800 text-emerald-400 shrink-0">پاسخ عقلی:</span>
                      <p className="text-slate-300 text-justify leading-relaxed">{obj.answer}</p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={() => onAskSupport(selectedArg.name, obj.objection, obj.answer)}
                        className="text-[10px] text-amber-400/80 hover:text-amber-400 font-bold transition-all cursor-pointer flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800"
                      >
                        مباحثه زنده با پشتیبان درباره این شبهه ←
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sources */}
            <div className="pt-3 text-[11px] text-slate-500 flex items-center gap-1">
              <span>منابع جهت مطالعه تفصیلی:</span>
              <span className="text-slate-400 italic">{selectedArg.sources.join(" | ")}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
