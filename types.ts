export interface Expert {
  id: string;
  name: string;
  role: string;
  skills: string[];
  rating: number;
  hourlyRate: number;
  avatar: string;
  category: 'AI' | 'ML' | 'Data Science' | 'Deep Learning';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Plan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  userRole: string;
  content: string;
  avatar: string;
}
