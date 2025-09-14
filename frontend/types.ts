
// FIX: Add 'id' and 'role' to the User interface to support the AdminPage component.
export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  streak: number;
  coins: number;
  role: 'admin' | 'student';
  education?: string;
  language?: string;
  interests?: string[];
}

export interface CourseTopic {
  id: string;
  day: number;
  name:string;
  completed: boolean;
  tutorial: string;
  notes: string;
  videoUrl?: string;
}

export interface Course {
  id: string;
  name: string;
  totalDays: number;
  completedDays: number;
  status: 'ongoing' | 'completed';
  topics: CourseTopic[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of the correct option
  explanation: string;
}

export interface TestResult {
  score: number;
  totalQuestions: number;
  timeTaken: string; // e.g., "6 min 30 sec"
  coinsEarned: number;
  answers: {
    questionId: string;
    userAnswer: number;
    correctAnswer: number;
  }[];
}

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: 'coin';
  image: string;
}

export type Page = 'home' | 'courses' | 'course-detail' | 'test' | 'results' | 'profile' | 'login' | 'signup' | 'store' | 'new-course';

export interface Route {
  page: Page;
  params?: {
    courseId?: string;
    day?: number;
  };
}
