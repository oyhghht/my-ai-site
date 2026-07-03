import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, ArrowLeft, Brain, User, AlertTriangle, Sparkles, Scale } from "lucide-react";
import { debatePersonas } from "../data/extra_data";

interface DebateMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export default function DebateArena() {
  const [selectedPersonaId, setSelectedPersonaId] = useState<string | null>(null);
  const [debateMessages, setDebateMessages] = useState<DebateMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const selectedPersona = debatePersonas.find(p => p.id === selectedPersonaId);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [debateMessages]);

  const startDebateWith = (personaId: string) => {
    setSelectedPersonaId(personaId);
    
    // Seed initial message based on persona
    const initialMessages: { [key: string]: string } = {
      atheist: "درود بر شما. من زیست‌شناس تجربی هستم. معتقدم تمام ادعاهای دین پیرامون وجود خدا عاری از شواهد تجربی آزمایشگاهی است. تکامل داروین به زیبایی تنوع حیات را تبیین کرده و جهان‌های موازی نیاز به خالق را ملغی ساخته‌اند. شما چه مدرک علمی محکمی برای وجود ماوراء دارید؟ بفرمایید، من آماده نقد هستم!",
      philosopher: "بسم الله الرحمن الرحیم. سلام و درود وافر بر شما پوینده گرامی معرفت عقلانی. به عنوان ملاصدرا، افتخار دارم در مسیر کشف سرچشمه مطلق وجود هم‌سخن شما باشم. من معتقدم عقل عمیق‌ترین ترازوی کائنات است. هر سوالی، تشکیکی یا ابهامی در باره اصالت وجود، حرکت جوهری یا براهین صدیقین دارید، صمیمانه بیان فرمایید تا به مدد استدلال محض واکاوی کنیم.",
      agnostic: "سلام بر شما دوست گرامی. من امانوئل کانت هستم. کار اصلی من نقد عقل مابعدالطبیعه است. به نظرم هم الهیات سنتی و هم الحاد جزمی در این لغزش شریک هستند که می‌خواهند با عقل نظری، اموری فراتر از تجربه حسی را اثبات یا ابطال کنند. ما نمی‌توانیم خدا را با عقل نظری بفهمیم، اما برای پاسداری از اخلاق به او نیاز داریم. موضع شما چیست؟ بیایید گفتگو کنیم.",
      scientist: "با سلام و احترام. انیشتین هستم. تماشای آسمان شب و اتم‌ها هر بار به من یادآوری می‌کند که کائنات بر اساس یک هارمونی و مهندسی شگفت‌انگیز ریاضی کار می‌کند. تصادف برای من بی‌معنی است؛ من معتقدم خدای جهان خود را در قانونمندی طبیعت نشان می‌دهد. با این حال، به خدای شخصی که عهده‌دار جزئیات پاداش و تنبیه باشد باور ندارم. مایلید کدام بخش از این هماهنگی کیهانی را مباحثه کنیم؟"
    };

    setDebateMessages([
      {
        id: "init",
        sender: "bot",
        text: initialMessages[personaId] || "آماده مناظره علمی و عقلانی هستم. لطفا پرسش یا نظر خود را بیان کنید.",
        timestamp: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  };

  const handleSendDebateMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading || !selectedPersonaId) return;

    const userMsg: DebateMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: inputText,
      timestamp: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
    };

    setDebateMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const history = debateMessages.map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personaId: selectedPersonaId,
          message: userMsg.text,
          history
        })
      });

      if (!res.ok) throw new Error("ارتباط با میدان مناظره ناموفق بود.");

      const data = await res.json();

      const botMsg: DebateMessage = {
        id: Math.random().toString(),
        sender: "bot",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
      };

      setDebateMessages(prev => [...prev, botMsg]);
    } catch (err) {
      setDebateMessages(prev => [
        ...prev,
        {
          id: "error",
          sender: "bot",
          text: "متاسفانه اختلالی در پاسخ هوشمند مناظره رخ داد. لطفا دوباره پیام خود را بفرستید.",
          timestamp: new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in" id="debate-arena-root">
      <div className="bg-gradient-to-l from-emerald-950/30 to-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-emerald-950 rounded-2xl border border-emerald-800">
            <Scale className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-emerald-100">میدان مناظره و تضارب عقلانی</h2>
            <p className="text-xs md:text-sm text-slate-400">مناظره زنده و برخط با فلاسفه و اندیشمندان نامدار برای سنجش عیار حقانیت عقلانی</p>
          </div>
        </div>
      </div>

      {!selectedPersonaId ? (
        <div className="space-y-6">
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed text-center max-w-xl mx-auto">
            یک حریف یا رفیق فکری را از لیست زیر برگزینید. هوش مصنوعی شبیه‌ساز با تحلیل آثار، کتاب‌ها و متدولوژی فکری او، با شما به مباحثه صمیمانه و بی‌پرده خواهد پرداخت.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {debatePersonas.map((p) => (
              <div 
                key={p.id}
                onClick={() => startDebateWith(p.id)}
                className={`border p-6 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] hover:shadow-lg flex flex-col justify-between ${
                  p.role === "skeptic" 
                    ? "bg-slate-900/60 border-red-950/60 hover:border-red-500/50" 
                    : "bg-slate-900/60 border-emerald-950/60 hover:border-emerald-500/50"
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      p.role === "skeptic" ? "bg-red-950 text-red-400 border border-red-900/40" : "bg-emerald-950 text-emerald-400 border border-emerald-900/40"
                    }`}>
                      {p.role === "skeptic" ? "منتقد اعتقادی" : "الهیاتی و کلامی"}
                    </span>
                    <Sparkles className="h-4 w-4 text-amber-400/80" />
                  </div>
                  <h3 className="text-base font-serif font-bold text-slate-200 mb-1">{p.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed text-justify mb-4">
                    {p.description}
                  </p>
                </div>
                <div className="flex justify-end pt-3 border-t border-slate-800">
                  <span className="text-xs text-amber-400 font-bold">ورود به تالار مناظره ←</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col h-[600px] animate-fade-in">
          {/* Header */}
          <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex justify-between items-center shrink-0">
            <button 
              onClick={() => setSelectedPersonaId(null)}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 font-bold transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 transform rotate-180" />
              <span>پایان مناظره و خروج</span>
            </button>
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full animate-pulse ${
                selectedPersona?.role === "skeptic" ? "bg-red-500" : "bg-emerald-500"
              }`} />
              <span className="text-xs font-serif font-bold text-slate-200">
                در حال مناظره با {selectedPersona?.name}
              </span>
            </div>
          </div>

          {/* Messages board */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-slate-950/20">
            {debateMessages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "mr-auto flex-row-reverse" : "ml-auto"}`}
              >
                <div className={`p-2.5 rounded-xl shrink-0 h-10 w-10 flex items-center justify-center border shadow-inner ${
                  msg.sender === "user" 
                    ? "bg-emerald-950 border-emerald-800 text-emerald-300" 
                    : selectedPersona?.role === "skeptic" 
                      ? "bg-red-950 border-red-800 text-red-300" 
                      : "bg-amber-950 border-amber-800 text-amber-300"
                }`}>
                  {msg.sender === "user" ? <User className="h-5 w-5" /> : <Brain className="h-5 w-5" />}
                </div>

                <div className={`p-4 rounded-2xl border text-sm leading-relaxed text-justify ${
                  msg.sender === "user" 
                    ? "bg-slate-900 border-emerald-900/40 text-slate-100 rounded-tr-none" 
                    : selectedPersona?.role === "skeptic"
                      ? "bg-slate-900 border-red-900/30 text-slate-100 rounded-tl-none shadow-md"
                      : "bg-slate-900 border-amber-900/30 text-slate-100 rounded-tl-none shadow-md"
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className="text-[9px] text-slate-500 block text-left mt-2 font-mono">{msg.timestamp}</span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3 ml-auto max-w-[80%] animate-pulse">
                <div className="p-2.5 bg-slate-800 rounded-xl shrink-0 h-10 w-10 flex items-center justify-center text-slate-400 border border-slate-700">
                  <Brain className="h-5 w-5" />
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1.5 justify-center py-2 px-3">
                    <span className="h-2 w-2 bg-slate-500 rounded-full animate-bounce" />
                    <span className="h-2 w-2 bg-slate-500 rounded-full animate-bounce delay-100" />
                    <span className="h-2 w-2 bg-slate-500 rounded-full animate-bounce delay-200" />
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-1 font-serif">در حال پردازش ادله کلامی...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form */}
          <form onSubmit={handleSendDebateMessage} className="p-4 bg-slate-950 border-t border-slate-850 flex gap-2 shrink-0">
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`پاسخ استدلالی خود را خطاب به ${selectedPersona?.name} بنویسید...`}
              disabled={isLoading}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-800 text-slate-950 disabled:text-slate-500 p-3.5 rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center shrink-0"
            >
              <Send className="h-5 w-5 transform rotate-180" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
