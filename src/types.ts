export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isVoiceInput?: boolean;
  isVoiceOutput?: boolean;
  codeSnippet?: {
    code: string;
    language: string;
  };
}

export interface Lesson {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  concepts: string[];
  markdownContent: string;
  codeExample?: string;
  codeLanguage?: string;
  quiz?: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  };
  miniProject?: {
    title: string;
    description: string;
    starterCode: string;
    language: string;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  iconName: string;
  difficulty: string;
  lessons: Lesson[];
}

export interface SavedNote {
  id: string;
  title: string;
  topic: string;
  content: string;
  date: string;
}

export interface ProjectIdea {
  id: string;
  title: string;
  description: string;
  category: string;
  specs: {
    complexity: string;
    hardware?: string[];
    technology?: string[];
  };
  steps: string[];
}
