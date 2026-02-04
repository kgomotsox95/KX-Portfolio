
export interface Project {
  title: string;
  description: string;
  url: string;
  category: 'Web' | 'IT Support' | 'Data';
  tags: string[];
}

export interface Skill {
  name: string;
  icon: string;
  category: 'Technical' | 'Soft';
}

export interface Internship {
  company: string;
  role: string;
  period: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
