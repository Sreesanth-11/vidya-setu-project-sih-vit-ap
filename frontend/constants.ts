
import type { User, Course, QuizQuestion, StoreItem } from './types';

// FIX: Add 'id' and 'role' to DUMMY_USER to align with the updated User interface.
export const DUMMY_USER: User = {
  id: 'demo-student',
  name: 'Demo Student',
  email: 'student@vidyasetu.com',
  avatarUrl: 'https://i.pravatar.cc/100?u=demo',
  streak: 25,
  coins: 1250,
  role: 'student',
  education: 'Master\'s Degree',
  language: 'English',
  interests: ['Web Development', 'UI/UX Design', 'Data Science', 'Machine Learning'],
};

export const DUMMY_COURSES: Course[] = [
  {
    id: 'mobile-app-dev',
    name: 'Mobile Application Development',
    totalDays: 30,
    completedDays: 5,
    status: 'ongoing',
    topics: Array.from({ length: 30 }, (_, i) => ({
      id: `topic-${i + 1}`,
      day: i + 1,
      name: `Topic Name ${i + 1}`,
      completed: i < 5,
      videoUrl: i % 3 === 0 ? 'https://www.youtube.com/embed/dQw4w9WgXcQ' : undefined,
      tutorial: `This is the tutorial content for Day ${i+1}. It would contain detailed instructions, code snippets, and examples related to Mobile Application Development. We'll cover state management, component lifecycle, and API integration.`,
      notes: `Key takeaways for Day ${i+1}:\n- Remember the difference between state and props.\n- Asynchronous functions can be tricky; use async/await.\n- Always test on both iOS and Android simulators.`,
    }))
  },
  {
    id: 'web-dev-basics',
    name: 'Web Development Basics',
    totalDays: 15,
    completedDays: 3,
    status: 'ongoing',
    topics: [],
  },
  {
    id: 'data-science',
    name: 'Introduction to Data Science',
    totalDays: 15,
    completedDays: 8,
    status: 'ongoing',
    topics: [],
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning Fundamentals',
    totalDays: 15,
    completedDays: 15,
    status: 'completed',
    topics: [],
  },
    {
    id: 'ui-ux-design',
    name: 'UI/UX Design Principles',
    totalDays: 15,
    completedDays: 15,
    status: 'completed',
    topics: [],
  },
  {
    id: 'blockchain-101',
    name: 'Blockchain 101',
    totalDays: 15,
    completedDays: 0,
    status: 'ongoing',
    topics: [],
  },
   {
    id: 'cybersecurity',
    name: 'Cybersecurity Essentials',
    totalDays: 15,
    completedDays: 10,
    status: 'ongoing',
    topics: [],
  },
];

export const DUMMY_QUIZ: QuizQuestion[] = [
    {
        id: 'q1',
        question: 'An algorithm takes the same amount of time to execute regardless of the input size. What is its time complexity?',
        options: ['O(1)', 'O(log n)', 'O(n^2)', 'O(n)'],
        correctAnswer: 0,
        explanation: 'This is correct. O(1) denotes constant time complexity, meaning the time required to run the algorithm is independent of the input size.',
    },
    {
        id: 'q2',
        question: 'Which data structure uses LIFO (Last-In, First-Out) principle?',
        options: ['Queue', 'Stack', 'Array', 'Linked List'],
        correctAnswer: 1,
        explanation: 'A Stack follows the LIFO principle. The last element added to the stack will be the first one to be removed.',
    },
    {
        id: 'q3',
        question: 'What does CSS stand for?',
        options: ['Creative Style Sheets', 'Computer Style Sheets', 'Cascading Style Sheets', 'Colorful Style Sheets'],
        correctAnswer: 2,
        explanation: 'CSS stands for Cascading Style Sheets. It\'s used for describing the presentation of a document written in a markup language like HTML.',
    },
    {
        id: 'q4',
        question: 'Which of the following is NOT a JavaScript framework/library?',
        options: ['React', 'Angular', 'Vue', 'Laravel'],
        correctAnswer: 3,
        explanation: 'Laravel is a PHP framework. React, Angular, and Vue are all popular JavaScript libraries/frameworks for building user interfaces.',
    },
    {
        id: 'q5',
        question: 'In object-oriented programming, what is encapsulation?',
        options: ['The ability of an object to take on many forms', 'The process of bundling data and methods that operate on the data into a single unit', 'The process where one class acquires the properties of another', 'The process of hiding complexity'],
        correctAnswer: 1,
        explanation: 'Encapsulation is the bundling of data (attributes) and methods (functions) that operate on that data into a single unit, or class.',
    },
     {
        id: 'q6',
        question: 'What is the default port for HTTP?',
        options: ['80', '443', '21', '8080'],
        correctAnswer: 0,
        explanation: 'The default port for HTTP is 80. Port 443 is for HTTPS.'
    },
    {
        id: 'q7',
        question: 'Which HTML tag is used to define an internal style sheet?',
        options: ['<script>', '<css>', '<style>', '<link>'],
        correctAnswer: 2,
        explanation: 'The <style> tag is used to define style information (CSS) for a document.'
    },
    {
        id: 'q8',
        question: 'What is the output of `2 + "2"` in JavaScript?',
        options: ['4', '"22"', '22', 'TypeError'],
        correctAnswer: 1,
        explanation: 'JavaScript performs type coercion. The number 2 is converted to a string "2", and then concatenated with the string "2" to produce "22".'
    },
    {
        id: 'q9',
        question: 'Which company developed the TypeScript language?',
        options: ['Google', 'Facebook', 'Microsoft', 'Apple'],
        correctAnswer: 2,
        explanation: 'TypeScript is a programming language developed and maintained by Microsoft.'
    },
    {
        id: 'q10',
        question: 'What does API stand for?',
        options: ['Application Programming Interface', 'Application Program Interface', 'Advanced Programming Interface', 'Application Programming Instruction'],
        correctAnswer: 0,
        explanation: 'API stands for Application Programming Interface, which is a set of rules and protocols for building and interacting with software applications.'
    }
];

export const DUMMY_STORE_ITEMS: StoreItem[] = [
    {
        id: 'item-1',
        name: 'E-Book: Advanced React Patterns',
        description: 'Deep dive into hooks, context, and performance optimizations.',
        cost: 500,
        icon: 'coin',
        image: 'https://i.imgur.com/3GqYgA2.png'
    },
    {
        id: 'item-2',
        name: '1-on-1 Mentorship Session',
        description: 'A 30-minute session with a senior developer to review your code.',
        cost: 1500,
        icon: 'coin',
        image: 'https://i.imgur.com/sC5I5a0.png'
    },
    {
        id: 'item-3',
        name: 'UI/UX Design Course Voucher',
        description: 'Get 50% off on our premium UI/UX design course.',
        cost: 800,
        icon: 'coin',
        image: 'https://i.imgur.com/L1T5C6d.png'
    },
    {
        id: 'item-4',
        name: 'Vidya Setu T-Shirt',
        description: 'Exclusive merchandise for our dedicated learners.',
        cost: 1200,
        icon: 'coin',
        image: 'https://i.imgur.com/p1z5J5L.png'
    }
];
