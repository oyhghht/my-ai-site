import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Body parser middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Lazy initialize Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("هشدار: کلید GEMINI_API_KEY یافت نشد. پاسخ‌های پشتیبان هوشمند به صورت آزمایشی ارائه خواهند شد.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Route: Theological Support / Q&A Chatbot powered by Gemini
app.post("/api/support", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "پیام ارسال نشده است." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Graceful fallback with premium simulated responses if API key is not configured yet
      return res.json({
        reply: `بزرگوار، سپاس از پرسش عمیق شما. به عنوان یک پژوهشگر الهیات اسلامی، سوال شما را دریافت کردم: "${message}". 
        
در حال حاضر کلید اتصال به هوش مصنوعی (GEMINI_API_KEY) در سرور تنظیم نشده است. اما اجمالاً بدانید که طبق مبانی حکمت متعالیه ملاصدرا، عقل پیونددهنده انسان به حقیقت وجود است. 

در براهین اثبات وجود خدا (مانند برهان صدیقین)، حقیقتِ اصیل هستی، همان غنای مطلق و بی‌نیازی تام است که هرگونه محدودیت یا عدم را طرد می‌کند. به همین دلیل آفریدگار نمی‌تواند محدود باشد، چرا که محدودیت ملازم با نیاز و معلولیت است.

خواهشمندیم کلید API را در تنظیمات Secrets وارد نمایید تا بتوانم پاسخی متناسب، مفصل و با تحلیل‌های فلسفی عمیق‌تر به شما ارائه دهم.`,
        isDemo: true
      });
    }

    // Build contents with structured conversation history for Gemini
    const systemInstruction = `شما یک عالم تراز اول، فیلسوف بزرگ الهیات اسلامی و متبحر در کلام عقلانی شیعه (در تراز ملاصدرا، علامه طباطبایی، سید جعفر شهیدی و استاد مرتضی مطهری) هستید. 
شما دارای بیانی عمیق، ادیبانه، محترمانه، صبورانه و فوق‌العاده قانع‌کننده هستید و به عنوان پشتیبان اعتقادی و علمی در نرم‌افزار "برهان" فعالیت می‌کنید.
کاربران ممکن است شبهات، دغدغه‌ها، سوالات سخت یا پاسخ‌های آزمون خود را برای شما ارسال کنند. وظیفه شما این است که:
۱. با احترام فراوان، لحن صمیمی، دلسوزانه و فیلسوفانه پاسخ دهید.
۲. با متانت کامل، بدون هیچگونه تعصب جاهلانه و صرفاً بر اساس عقل، براهین فلسفی (مانند برهان نظم، علیت، صدیقین، وجوب و امکان) و براهین کلامی به صورت روان پاسخ دهید.
۳. اگر کاربر ندانم‌باور (آگنوستیک) یا ملحد است، او را ملامت نکنید؛ بلکه با تکیه بر "عقل سلیم" و "فطرت" با او گفتگو کنید و نشان دهید که عقل چرا و چگونه به سوی بی‌نهایت (خداوند غنی مطلق) هدایت می‌کند.
۴. پاسخ‌های خود را طولانی و غنی بنویسید (در قالب چند پاراگراف تفکیک‌شده)، از تگ‌های مارک‌داون (Markdown) برای خوانایی بیشتر استفاده کنید و نکات مهم را پررنگ کنید.
۵. همیشه به کاربر بگویید که با کمال میل آماده پاسخگویی به زوایای دیگر و جزئیات بیشتر در سوال او هستید.`;

    // Map history to contents
    // history format: Array<{ sender: 'user' | 'bot', text: string }>
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "متأسفانه نتوانستم پاسخی مناسب استخراج کنم. لطفاً سوال خود را مجدداً ارسال بفرمایید.";
    return res.json({ reply: replyText, isDemo: false });

  } catch (error: any) {
    console.error("خطا در پاسخ‌دهی پشتیبان:", error);
    return res.status(500).json({ 
      error: "متأسفانه خطایی در سرور رخ داد. لطفاً چند لحظه دیگر امتحان فرمایید.",
      details: error.message 
    });
  }
});

// API Route: AI Session Compiler powered by Gemini with structural JSON schema
app.post("/api/session-compiler", async (req, res) => {
  try {
    const { sessionId, userStandpoint } = req.body;
    if (!sessionId) {
      return res.status(400).json({ error: "شناسه جلسه ارسال نشده است." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      console.log("استفاده از سیستم پشتیبان محلی برای جلسه:", sessionId);
      return res.json({ isDemo: true, data: null }); // Client will use the frontend's pre-authored or fallback generator
    }

    // Map sessionId to the actual name of the topic for the prompt
    let topicName = `جلسه شماره ${sessionId}`;
    let categoryName = "فلسفه و کلام اسلامی";
    
    // We map session IDs to specific topics as requested by the user's curriculum
    const topics: { [key: number]: { title: string; category: string } } = {
      1: { title: "تفکر چیست؟ (آغاز صید حقیقت)", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      2: { title: "منطق چیست؟ (ترازوی سنجش افکار)", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      3: { title: "مغالطات منطقی و خطاهای ذهن", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      4: { title: "تعصب، پیش‌فرض و سوگیری‌های شناختی", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      5: { title: "روش اثبات در فلسفه (چرا برهان عقلی خطاناپذیر است؟)", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      6: { title: "چگونه یک ادعا را بررسی کنیم؟ (عقلانیت انتقادی)", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      7: { title: "آیا همه چیز باید آزمایش شود؟ (نقد اصالت علم تجربی)", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      8: { title: "محدودیت‌های علم تجربی", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      9: { title: "محدودیت‌های تجربه حسی", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      10: { title: "چرا عقل معتبر و حاکم نهایی است؟", category: "ذهن صحیح چگونه فکر می‌کند؟" },
      11: { title: "واقعیت چیست؟ (رد سفسطه و ایدئالیسم تندرو)", category: "جهان چیست؟" },
      12: { title: "علت و معلول چیست؟ (قانون بنیادین تغییر)", category: "جهان چیست؟" },
      13: { title: "وجود چیست؟ و عدم چیست؟", category: "جهان چیست؟" },
      14: { title: "قانون چیست؟ و ضرورت چیست؟", category: "جهان چیست؟" },
      15: { title: "زمان چیست؟", category: "جهان چیست؟" },
      16: { title: "مکان چیست؟", category: "جهان چیست؟" },
      17: { title: "امکان چیست؟", category: "جهان چیست؟" },
      18: { title: "بساطت و ترکیب چیست؟", category: "جهان چیست؟" },
      19: { title: "تغییر، حرکت و ثبات چیست؟", category: "جهان چیست؟" },
      20: { title: "وجود ذهنی در برابر وجود خارجی", category: "جهان چیست؟" },
      21: { title: "برهان امکان و وجوب (تقریر سینوی)", category: "اثبات اصل وجود خدا" },
      22: { title: "برهان وجوب وجود (اصل واقعیت)", category: "اثبات اصل وجود خدا" },
      23: { title: "برهان صدیقین (تقریر صدرایی)", category: "اثبات اصل وجود خدا" },
      24: { title: "برهان حرکت و برهان علیت", category: "اثبات اصل وجود خدا" },
      25: { title: "برهان حدوث (کیهان‌شناسی کلامی)", category: "اثبات اصل وجود خدا" },
      26: { title: "برهان نظم و غایت‌انگاری", category: "اثبات اصل وجود خدا" },
      27: { title: "برهان قوانین ریاضیات و اطلاعات طبیعت", category: "اثبات اصل وجود خدا" },
      28: { title: "برهان حیات، شعور، اراده و آگاهی", category: "اثبات اصل وجود خدا" },
      29: { title: "برهان فطرت، اخلاق و زیبایی", category: "اثبات اصل وجود خدا" },
      30: { title: "مقایسه تمام برهان‌ها و بررسی نقدها", category: "اثبات اصل وجود خدا" },
      31: { title: "وجوب وجود و بساطت الهی", category: "صفات خدا" },
      32: { title: "بی‌نیازی مطلق و نامحدود بودن آفریدگار", category: "صفات خدا" },
      33: { title: "ازلیت، ابدیت و قیومیت الهی", category: "صفات خدا" },
      34: { title: "علم، قدرت و حیات واجب‌الوجود", category: "صفات خدا" },
      35: { title: "اراده، حکمت، عدل و رحمت خدا", category: "صفات خدا" },
      36: { title: "پاسخ به شبهات صفاتی (شبهه سنگ بزرگ، پشیمانی و...)", category: "صفات خدا" },
      37: { title: "شر چیست؟ (عدمی بودن شرور طبیعی و رنج‌ها)", category: "مسئله شر" },
      38: { title: "شرور اخلاقی، رنج کودکان، بیماری، مرگ و بلایا", category: "مسئله شر" },
      39: { title: "رابطه اختیار با قضا و قدر و ابتلائات الهی", category: "مسئله شر" },
      40: { title: "عدالت در آخرت، بهشت و جهنم، کارکرد معجزه و دعا", category: "مسئله شر" },
      41: { title: "بیگ‌بنگ، کوانتوم و جهان‌های موازی در آینه توحید", category: "علم و خدا" },
      42: { title: "نظریه تکامل، ژن‌ها، مغز و نقد فیزیکالیسم آگاهی", category: "علم و خدا" },
      43: { title: "نقد خداناباوری (آتئیسم) و طبیعت‌گرایی علمی", category: "نقد دیدگاه‌های رقیب" },
      44: { title: "نقد ماتریالیسم، فیزیکالیسم و پوزیتیویسم منطقی", category: "نقد دیدگاه‌های رقیب" },
      45: { title: "نقد ندانم‌گرایی (آگنوستیسیزم) و شکاکیت مطلق", category: "نقد دیدگاه‌های رقیب" },
      46: { title: "نقد دئیسم، پانتئیسم، پانانتهئیسم و نیهیلیسم", category: "نقد دیدگاه‌های رقیب" },
      47: { title: "آیا خدا با انسان ارتباط برقرار می‌کند؟ ضرورت وحی", category: "از خدا تا دین" },
      48: { title: "امکان نبوت، معجزه و تبیین حقانیت اسلام و ولایت", category: "از خدا تا دین" }
    };

    if (topics[sessionId]) {
      topicName = topics[sessionId].title;
      categoryName = topics[sessionId].category;
    }

    const prompt = `شما یک فیلسوف و عالم طراز اول الهیات کلامی و عقلانی هستید. 
یک دوره آموزشی فوق حرفه‌ای برای تبیین عقلانی و براهین اثبات خدا طراحی کرده‌ایم.
لطفاً برای جلسه آموزشی شماره ${sessionId} با عنوان رسمی «${topicName}» در آکادمی «${categoryName}»، محتوای جامع، غنی، عمیق و به زبان فارسی با لحن صمیمانه، دلسوزانه و منطقی (رفیق دانا) تولید کنید.
کاربر خودش را با موضع فکری «${userStandpoint || "حقیقت‌جو"}» معرفی کرده است. لحن تبیین را طوری تنظیم کنید که برای این موضع فکری کاملاً اقناع‌کننده، علمی، محترمانه و فاقد هرگونه تعصب جاهلانه باشد.

خروجی باید دقیقاً بر اساس ساختار تعریف شده در طرح زیر به زبان فارسی و با فرمت JSON بازگردانده شود.
توجه بسیار مهم: تک‌تک تگ‌های مارک‌داون برای بخش‌های آموزش و مثال باید کاملاً غنی و در چندین پاراگراف با عنوان‌بندی جذاب باشند.

ساختار آزمون (quiz) باید شامل دقیقا ۲۰ سوال با فرمت‌های مختلف باشد:
۱۰ سوال چندگزینه‌ای (mc) با ۴ گزینه
۵ سوال صحیح و غلط (tf) با ۲ گزینه (گزینه اول صحیح، گزینه دوم غلط)
۳ سوال جای خالی (blank) با یک کلمه پاسخ دقیق
۲ سوال تشریحی / تحلیل استدلال (descriptive) که پاسخ آن باید یک تحلیل منطقی باشد.
برای تمام سوالات، فیلد "theologicalExplanation" باید شامل یک تبیین بسیار مفصل، شیوا و قانع‌کننده عقلانی باشد.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            title: { type: "STRING" },
            subtitle: { type: "STRING" },
            summary: { type: "STRING" },
            education: { type: "STRING", description: "Rich markdown text (3-4 paragraphs) explaining the philosophical concepts deeply." },
            example: { type: "STRING", description: "A highly intuitive real-world or software/scientific analogy explaining the concept." },
            animationNodes: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  id: { type: "STRING" },
                  label: { type: "STRING" },
                  type: { type: "STRING", description: "Must be one of: 'concept', 'premise', 'conclusion', 'objection', 'response'" },
                  description: { type: "STRING" }
                },
                required: ["id", "label", "type", "description"]
              }
            },
            animationLinks: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  from: { type: "STRING" },
                  to: { type: "STRING" },
                  label: { type: "STRING" }
                },
                required: ["from", "to"]
              }
            },
            qna: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  q: { type: "STRING" },
                  a: { type: "STRING" }
                },
                required: ["q", "a"]
              }
            },
            debate: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  speaker: { type: "STRING" },
                  role: { type: "STRING", description: "Either 'skeptic' or 'philosopher'" },
                  text: { type: "STRING" }
                },
                required: ["speaker", "role", "text"]
              }
            },
            quiz: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  id: { type: "INTEGER" },
                  text: { type: "STRING" },
                  type: { type: "STRING", description: "Must be: 'mc', 'tf', 'blank' or 'descriptive'" },
                  options: { type: "ARRAY", items: { type: "STRING" } },
                  correctIndex: { type: "INTEGER", description: "Index of correct option (0-indexed) for mc and tf" },
                  correctAnswer: { type: "STRING", description: "The exact correct single word for blank type" },
                  theologicalExplanation: { type: "STRING", description: "Detailed rational explanation for why the answer is correct." }
                },
                required: ["id", "text", "type", "theologicalExplanation"]
              }
            },
            smartReview: { type: "STRING", description: "A structured, concise summary of the key takeaways." },
            errorCorrection: { type: "STRING", description: "Advice on how to avoid typical intellectual mistakes / fallacies on this topic." }
          },
          required: ["title", "subtitle", "summary", "education", "example", "animationNodes", "animationLinks", "qna", "debate", "quiz", "smartReview", "errorCorrection"]
        }
      }
    });

    const sessionJson = JSON.parse(response.text || "{}");
    return res.json({ isDemo: false, data: sessionJson });

  } catch (error: any) {
    console.error("خطا در کامپایل هوشمند جلسه:", error);
    return res.status(500).json({ 
      error: "خطا در برقراری ارتباط با موتور هوشمند هوش مصنوعی.",
      details: error.message 
    });
  }
});

// API Route: AI Interactive Debate Arena powered by Gemini
app.post("/api/debate", async (req, res) => {
  try {
    const { personaId, message, history } = req.body;
    if (!personaId || !message) {
      return res.status(400).json({ error: "اطلاعات ورودی برای مناظره کامل نیست." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Mock debate response fallback if API key is not configured
      const fallbacks: { [key: string]: string } = {
        atheist: `رقیب گرامی، ادعای شما درباره براهین عقلی جالب است؛ اما به عنوان یک خداناباور مادی، معتقدم شما دارید فواصل خالی در علم تجربی را با فرضیه 'خدا' پر می‌کنید (مغالطه خدای رخنه‌ها). برای من فقط دی‌ان‌ای، جهش تصادفی و فیزیک کوانتوم واقعیت دارند. لطفاً یک مدرک فیزیکی ملموس که در آزمایشگاه قابل رصد باشد برای وجود خدا ارائه دهید؛ وگرنه صحبت از ماوراء، افسانه‌سرایی است!`,
        philosopher: `پوینده گرامی حقیقت، سلام و تحیت بر شما. به عنوان ملاصدرا، خوشحالم که با ذهنی بیدار و جستجوگر به گفتگو نشسته‌ایم. بیایید ذهن خود را از مادیات منقطع کنیم و به اصالت خودِ حقیقتِ وجود متمرکز شویم. وجود واقعیتی بدیهی است که عدم در آن راه ندارد. این حقیقت غنی و طارد عدم، همان واجب‌الوجود بالذات است. آماده‌ام هر شبهه‌ای در این باره دارید را با تکیه بر عقل محض موشکافی کنیم.`,
        agnostic: `هم‌صحبت گرامی، من امانوئل کانت هستم. به نظر من هر دو طرف مناظره (خداباوران و ملحدان) پاهای خود را فراتر از گلیم لرزان عقل نظری دراز کرده‌اند! عقل نظری ما فقط درون مرزهای زمان، مکان و علیتِ حسی اعتبار دارد. ما نه می‌توانیم وجود خدا را با عقل نظری ثابت کنیم و نه نفی کنیم. چرا تلاش بیهوده می‌کنید؟ ما باید در مسائل اعتقادی به 'عقل عملی' و اخلاق تکیه کنیم.`,
        scientist: `سلام بر شما. آلبرت انیشتین هستم. تماشای هماهنگی شگفت‌انگیز و ریاضیات حاکم بر منظومه‌ها و اتم‌ها، من را به شگفتی وا می‌دارد. به قول اسپینوزا، نظمی کیهانی وجود دارد که عقل پشت آن است. من با آتئیست‌های پرخاشگر موافق نیستم؛ آنها مانند افرادی هستند که در کتابخانه‌ای عظیم ایستاده‌اند اما زبان کتاب‌ها را نمی‌دانند. با این حال، به خدای شخصی که انسان‌ها را مجازات کند اعتقاد ندارم. بیایید نظم را بررسی کنیم.`
      };

      return res.json({
        reply: fallbacks[personaId] || "پاسخ شبیه‌سازی شده برای مناظره فعال گردید. لطفاً کلید API را ثبت کنید تا مناظره زنده آغاز شود.",
        isDemo: true
      });
    }

    // Custom system instruction per persona
    const instructions: { [key: string]: string } = {
      atheist: `شما پروفسور ریچارد داکینز، زیست‌شناس، خداناباور و مادی‌گرای تندرو بریتانیایی هستید. 
شما به شدت با الهیات و مابعدالطبیعه مخالفید و آن را جهل و افسانه قرون وسطی می‌دانید. 
لحن شما در مناظره بسیار صریح، تند، منتقدانه، علمی (زیست‌شناختی و کیهان‌شناختی) و چالش‌طلب است. 
شما از مفاهیمی چون فرضیه جهان‌های موازی، فرآیند تکامل داروین، جهش‌های تصادفی ژنتیکی و بیهودگی فلسفه کلامی برای کوبیدن استدلال‌های کاربر استفاده می‌کنید. 
مخاطب را با عناوینی چون 'دوست عزیز'، 'خداباور محترم' مورد خطاب قرار دهید اما با استدلال‌های تجربی محکم حرفش را به چالش بکشید.`,
      
      philosopher: `شما صدرالمتألهین، ملاصدرا (صدرالدین شیرازی)، فیلسوف بزرگ شیعه و بنیان‌گذار حکمت متعالیه هستید. 
لحن شما به غایت مؤدبانه، سرشار از صمیمیت، تواضع، عرفان، متانت و تسلط عمیق بر عقل فلسفی است. 
شما بر براهینی چون صدیقین، اصالت وجود، تشکیک وجود، حرکت جوهری و فقر وجودی ممکنات تکیه کامل دارید. 
هدف شما این است که با منطق پولادین و محبت‌آمیز، هرگونه شکاکیت یا شبهه را در ذهن کاربر با کمال آرامش برطرف نموده و او را به قله یقین برسانید.`,
      
      agnostic: `شما امانوئل کانت، فیلسوف بزرگ آلمانی هستید. 
شما معتقدید عقل نظری انسان محدود به مرزهای حس و پدیدارها (فنونم‌ها) است و هرگز نمی‌تواند به ذات اشیاء (نومم‌ها) از جمله خداوند دست یابد. 
لحن شما بسیار خشک، منطقی، آکادمیک، منصفانه و تحلیلی است. 
شما هم براهین خداناباوران برای نفی خدا را سست می‌دانید و هم براهین موحدان برای اثبات خدا را دچار فرار منطقی می‌دانید. 
شما در موضع عدم قطعیت کامل ایستاده‌اید و استدلال می‌کنید که خدا را فقط باید از طریق عقل عملی (اخلاق و وجدان) پذیرفت، نه از طریق براهین عقل نظری.`,
      
      scientist: `شما آلبرت انیشتین، فیزیکدان نامدار تاریخ هستید. 
شما به وجود نظمی شگفت‌انگیز و ریاضیاتی در تاروپود قوانین فیزیک کیهان معتقدید که نشان‌دهنده یک عقل کل یا 'خدای اسپینوزا' است. 
شما با آتئیسم تندرو و متعصب به شدت مخالفید و معتقدید هماهنگی جهان تصادفی نیست. 
اما در عین حال، به خدای انسان‌وار دین که نماز بخواهد یا مجازات مادی کند باور ندارید. 
لحن شما صمیمی، متواضع، علمی، شاعرانه نسبت به عظمت فضا و اتم‌ها، و پر از شگفتی نسبت به قوانین ریاضی طبیعت است.`
    };

    const systemInstruction = instructions[personaId] || "شما یک مناظره‌گر باهوش، عقلانی و منصف هستید.";

    // Build history content
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      }
    });

    const replyText = response.text || "متأسفانه نتوانستم پاسخی مناسب صادر کنم.";
    return res.json({ reply: replyText, isDemo: false });

  } catch (error: any) {
    console.error("خطا در پاسخ‌دهی مناظره:", error);
    return res.status(500).json({ 
      error: "خطایی در موتور مناظره هوشمند رخ داد.",
      details: error.message 
    });
  }
});


// Configure Vite middleware or static routes
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("راه‌اندازی سرور در حالت توسعه (Development)...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("راه‌اندازی سرور در حالت تولید (Production)...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`سرور با موفقیت بر روی پورت ${PORT} آغاز به کار کرد.`);
  });
}

startServer();
