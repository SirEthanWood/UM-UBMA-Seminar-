export interface Instructor {
  name: string;
  role: string;
  bio: string;
  image: string;
  favoriteTechnique: string;
  credentials: string[];
}

export interface Inquiry {
  id: string;
  schoolName: string;
  contactName: string;
  email: string;
  phone: string;
  targetAgeGroup: string;
  estimatedStudents: number;
  preferredDate: string;
  specialNotes: string;
  timestamp: string;
}

export type SlideCategory = 'intro' | 'pedagogy' | 'curriculum' | 'team' | 'planner' | 'next-steps' | 'contact';

export interface Slide {
  id: string;
  title: string;
  subtitle?: string;
  category: SlideCategory;
}
