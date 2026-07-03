import React, { useState } from "react";
import { ShieldAlert, ArrowLeft, HelpCircle, Eye, EyeOff, BookOpen, AlertCircle, FileText, CheckCircle } from "lucide-react";
import { doubtBank, DoubtItem } from "../data/extra_data";

interface DoubtBankProps {
  onAskSupport: (doubtTitle: string, doubtText: string, answerText: string) => void;
}

export default function DoubtBank({ onAskSupport }: DoubtBankProps) {
  const [selectedDoubt, setSelectedDoubt] = useState<DoubtItem | null>(null);
  const [revealAnalysis, setRevealAnalysis] = useState<boolean>(false);

  return (
    <div className="space-y-6 animate-fade-in" id="doubt-bank-root">
      <div className="bg-gradient-to-l from-red-950/20 to-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-red-950 rounded-2xl border border-red-900">
            <ShieldAlert className="h-6 w-6 text-red-400" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-red-100">تالار موشکافی و بانک شبهات</h2>
            <p className="text-xs md:text-sm text-slate-400">کالبدشکافی عادلانه و عاری از جبهه‌گیری سخت‌ترین دغدغه‌های مادی‌گرایان و ندانم‌گرایان</p>
          </div>
        </div>
      </div>

      {!selectedDoubt ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {doubtBank.map((doubt) => (
            <div 
              key={doubt.id}
              onClick={() => { setSelectedDoubt(doubt); setRevealAnalysis(false); }}
              className="bg-slate-900/80 border border-slate-800/80 hover:border-red-500/50 p-5 rounded-2xl cursor-pointer transition-all hover:shadow-lg hover:shadow-black/50 group"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] bg-red-950/80 text-red-400 px-2 py-0.5 rounded border border-red-900/40">
                  {doubt.category}
                </span>
                <span className="text-[10px] text-slate-500">منشأ تجربی</span>
              </div>
              <h3 className="text-base font-serif font-bold text-slate-200 group-hover:text-red-300 transition-colors mb-2">
                {doubt.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4 text-justify">
                {doubt.text}
              </p>
              <div className="flex justify-between items-center pt-3 border-t border-slate-800 text-[11px] text-slate-500">
                <span>تحلیل گام به گام</span>
                <span className="text-red-400/80 group-hover:text-red-400 font-bold transition-colors">موشکافی علمی ←</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl animate-fade-in">
          {/* Header */}
          <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
            <button 
              onClick={() => setSelectedDoubt(null)}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-400 font-bold transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 transform rotate-180" />
              <span>بازگشت به تالار شبهات</span>
            </button>
            <span className="text-[11px] bg-red-950/80 text-red-400 border border-red-900 px-3 py-1 rounded-full font-serif">
              نقد منصفانه و عقلانی
            </span>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="space-y-2">
              <span className="text-xs bg-red-950/80 text-red-400 px-2 py-0.5 rounded border border-red-900/40">{selectedDoubt.category}</span>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-slate-100">{selectedDoubt.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed text-justify bg-slate-950/40 p-4 rounded-xl border border-slate-850 italic">
                « {selectedDoubt.text} »
              </p>
              <div className="text-[11px] text-slate-500">
                <span>ریشه و خاستگاه تاریخی: </span>
                <span className="text-slate-400">{selectedDoubt.origin}</span>
              </div>
            </div>

            {/* Hidden Assumptions */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850">
              <h4 className="text-sm font-bold text-red-400 mb-3 flex items-center gap-1.5">
                <AlertCircle className="h-4.5 w-4.5" />
                پشت‌صحنه شبهه (پیش‌فرض‌های پنهان و نانوشته)
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-3 text-justify">
                بسیاری از شبهات بر اساس یک‌سری قضایای اثبات‌نشده بنا می‌شوند که در کلام اول از دید مخاطب مخفی می‌ماند. کالبدشکافی پیش‌فرض‌های پنهان این شبهه:
              </p>
              <ul className="space-y-2">
                {selectedDoubt.hiddenAssumptions.map((ass, i) => (
                  <li key={i} className="text-xs md:text-sm text-slate-300 flex gap-2 leading-relaxed">
                    <span className="text-red-400 font-bold">●</span>
                    <span>{ass}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Logical Analysis Accordion */}
            <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-850">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold text-slate-300 flex items-center gap-1.5">
                  <FileText className="h-4.5 w-4.5 text-amber-500" />
                  تحلیل صوری و منطقی شبهه (برای فیلسوفان)
                </h4>
                <button
                  onClick={() => setRevealAnalysis(!revealAnalysis)}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-750 text-slate-300 text-[11px] rounded-lg border border-slate-700 transition-all cursor-pointer flex items-center gap-1"
                >
                  {revealAnalysis ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>پنهان‌سازی تحلیل صوری</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>نمایش تحلیل صوری منطق</span>
                    </>
                  )}
                </button>
              </div>
              {revealAnalysis && (
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed text-justify bg-slate-900/60 p-4 rounded-xl border border-slate-800 mt-4 animate-fade-in">
                  {selectedDoubt.logicalAnalysis}
                </p>
              )}
            </div>

            {/* Multi-Perspective Answers */}
            <div className="space-y-4 pt-4 border-t border-slate-850">
              <h4 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
                تبیین‌ها و پاسخ‌های چندگانه تخصصی
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedDoubt.answers.philosophical && (
                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] bg-blue-950 text-blue-300 px-2.5 py-0.5 rounded border border-blue-900 font-bold block w-fit mb-3">۱. تبیین عمیق فلسفی (عقلی محض)</span>
                      <p className="text-xs text-slate-300 leading-relaxed text-justify">{selectedDoubt.answers.philosophical}</p>
                    </div>
                  </div>
                )}

                {selectedDoubt.answers.theological && (
                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] bg-purple-950 text-purple-300 px-2.5 py-0.5 rounded border border-purple-900 font-bold block w-fit mb-3">۲. تبیین کلامی و الهیاتی (عدل و معاد)</span>
                      <p className="text-xs text-slate-300 leading-relaxed text-justify">{selectedDoubt.answers.theological}</p>
                    </div>
                  </div>
                )}

                {selectedDoubt.answers.scientific && (
                  <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2.5 py-0.5 rounded border border-emerald-900 font-bold block w-fit mb-3">۳. تبیین علمی و تجربی (کیهان‌شناختی)</span>
                      <p className="text-xs text-slate-300 leading-relaxed text-justify">{selectedDoubt.answers.scientific}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Critique and Strengths of Answers */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850">
              <h4 className="text-sm font-bold text-amber-400 mb-2">سنجش بی‌طرفانه تبیین‌های فوق:</h4>
              <p className="text-xs text-slate-300 leading-relaxed text-justify">{selectedDoubt.critiquesAndStrength}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-850 items-center justify-between">
              <div className="text-[11px] text-slate-500">
                <span>کتب مرجع: </span>
                <span className="text-slate-400 italic">{selectedDoubt.sources.join(" | ")}</span>
              </div>
              <button
                onClick={() => onAskSupport(
                  selectedDoubt.title, 
                  selectedDoubt.text, 
                  selectedDoubt.answers.philosophical || selectedDoubt.answers.theological || "پاسخ عقلانی"
                )}
                className="text-xs text-slate-950 bg-gradient-to-l from-amber-400 to-emerald-500 hover:from-amber-500 hover:to-emerald-600 font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md"
              >
                هنوز شبهه در ذهنتان حل نشده؟ اینجا کلیک کنید و گفتگو را زنده ادامه دهید ←
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
