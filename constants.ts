import { Expert, Service, Plan, Review } from './types';

export const EXPERTS: Expert[] = [
  {
    id: '1',
    name: 'Dr. Arsalan Khan',
    role: 'Senior ML Engineer',
    skills: ['NLP', 'TensorFlow', 'Python'],
    rating: 4.9,
    hourlyRate: 85,
    avatar: 'https://picsum.photos/seed/expert1/200/200',
    category: 'ML'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    role: 'AI Strategy Consultant',
    skills: ['LLM', 'LangChain', 'OpenAI'],
    rating: 5.0,
    hourlyRate: 120,
    avatar: 'https://picsum.photos/seed/expert2/200/200',
    category: 'AI'
  },
  {
    id: '3',
    name: 'Chen Wei',
    role: 'Data Visualization Expert',
    skills: ['D3.js', 'Tableau', 'PowerBI'],
    rating: 4.8,
    hourlyRate: 65,
    avatar: 'https://picsum.photos/seed/expert3/200/200',
    category: 'Data Science'
  },
  {
    id: '4',
    name: 'Elena Rodriguez',
    role: 'Computer Vision Expert',
    skills: ['PyTorch', 'OpenCV', 'YOLO'],
    rating: 4.9,
    hourlyRate: 95,
    avatar: 'https://picsum.photos/seed/expert4/200/200',
    category: 'AI'
  },
  {
    id: '5',
    name: 'James Wilson',
    role: 'Predictive Analytics Lead',
    skills: ['Scikit-learn', 'Pandas', 'SQL'],
    rating: 4.7,
    hourlyRate: 75,
    avatar: 'https://picsum.photos/seed/expert5/200/200',
    category: 'ML'
  },
  {
    id: '6',
    name: 'Amara Okafor',
    role: 'Healthcare Data Scientist',
    skills: ['Bioinformatics', 'R', 'Stats'],
    rating: 4.9,
    hourlyRate: 110,
    avatar: 'https://picsum.photos/seed/expert6/200/200',
    category: 'Data Science'
  },
  {
    id: '7',
    name: 'Marcus Thorne',
    role: 'Deep Learning Architect',
    skills: ['GNNs', 'Transformers', 'CUDA'],
    rating: 5.0,
    hourlyRate: 150,
    avatar: 'https://picsum.photos/seed/expert7/200/200',
    category: 'Deep Learning'
  },
  {
    id: '8',
    name: 'Lila Rossi',
    role: 'AI Product Manager',
    skills: ['Agile', 'MLOps', 'Strategy'],
    rating: 4.8,
    hourlyRate: 90,
    avatar: 'https://picsum.photos/seed/expert8/200/200',
    category: 'AI'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Predictive modeling and custom algorithm development tailored to your business data.',
    icon: 'Brain'
  },
  {
    id: 'da',
    title: 'Data Analysis',
    description: 'Transforming raw data into actionable business insights with beautiful visualizations.',
    icon: 'BarChart'
  },
  {
    id: 'ai',
    title: 'AI Solutions',
    description: 'End-to-end automation and intelligent workflows integrated directly into your stack.',
    icon: 'Cpu'
  },
  {
    id: 'dl',
    title: 'Deep Learning',
    description: 'Neural network design for complex pattern recognition and advanced predictions.',
    icon: 'Box'
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    description: 'Advanced image processing, object detection, and facial recognition systems.',
    icon: 'Eye'
  }
];

export const PLANS: Plan[] = [
  {
    name: 'Basic',
    price: '$0',
    features: [
      'Browse Experts',
      'Post 3 Jobs/month',
      'Standard Support',
      'Community Access'
    ]
  },
  {
    name: 'Standard',
    price: '$49',
    isPopular: true,
    features: [
      'Priority Job Posting',
      'Verified Badge',
      'Direct Messaging',
      '24/7 Priority Support',
      'Talent Matching'
    ]
  },
  {
    name: 'Premium',
    price: '$99',
    features: [
      'Managed Hiring',
      'NDA Paperwork',
      'Dedicated Account Manager',
      'Unlimited Job Posts',
      'Contract Templates'
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    userName: 'David Miller',
    userRole: 'CTO @ Nexus Tech',
    content: 'Harmain AI Site transformed our data strategy. The expert we hired integrated seamlessly and delivered results in weeks.',
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: '2',
    userName: 'Sophia Garcia',
    userRole: 'Founder @ HealthAI',
    content: 'Elite talent delivered through a beautiful platform. The process was transparent and extremely efficient.',
    avatar: 'https://picsum.photos/seed/user2/100/100'
  },
  {
    id: '3',
    userName: 'Robert Chen',
    userRole: 'Product Lead @ Fintech Solutions',
    content: 'Hand-picked AI experts that actually understand business value. Highly recommended for complex implementations.',
    avatar: 'https://picsum.photos/seed/user3/100/100'
  }
];
