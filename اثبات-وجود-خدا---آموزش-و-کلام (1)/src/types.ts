export interface User {
  username: string;
  email: string;
  registered: boolean;
  completedLessons: number[]; // Array of lesson IDs
  currentLessonId: number;
  completedSessions?: number[]; // Array of session IDs (1 to 48)
  sessionScores?: Record<number, number>; // Maps sessionId -> quiz percentage (0 to 100)
  standpoint?: string; // "حقیقت‌جو" | "ندانم‌باور" | "شیعه معتقد" | "پیرو ادیان دگر"
}

export interface DiagramNode {
  id: string;
  label: string;
  type: 'concept' | 'premise' | 'conclusion' | 'objection' | 'response';
  description: string;
}

export interface DiagramLink {
  from: string;
  to: string;
  label?: string;
  style?: 'solid' | 'dashed';
}

export interface LessonDiagram {
  title: string;
  description: string;
  nodes: DiagramNode[];
  links: DiagramLink[];
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  theologicalExplanation: string; // The elaborate rational explanation for the quiz answer
}

export interface Quiz {
  title: string;
  questions: Question[];
}

export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  category: 'مقدمات' | 'براهین اثبات' | 'شبهات و صفات' | 'جمع‌بندی';
  durationMinutes: number;
  difficulty: 'مقدماتی' | 'متوسط' | 'عمیق و فلسفی';
  summary: string;
  fullContent: string; // Markdown supported
  diagram: LessonDiagram;
  quiz: Quiz;
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  message: string;
  status: 'در انتظار پاسخ' | 'پاسخ داده شده' | 'بسته شده';
  date: string;
  reply?: string;
}
