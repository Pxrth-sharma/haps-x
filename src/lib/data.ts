import type { Startup, Mentor, Investor, NewsArticle } from '@/types';

export const startups: Startup[] = [
  {
    id: '1',
    name: 'FinTech Innovators',
    founder: 'Alice Johnson',
    industry: 'Financial Technology',
    description: 'Revolutionizing personal finance with AI-driven budget planning and investment advice.',
    pitchDeckUrl: '#',
    achievements: 'Secured $1M in seed funding.',
    image: 'startup-1',
  },
  {
    id: '2',
    name: 'HealthWave',
    founder: 'Bob Williams',
    industry: 'Health Technology',
    description: 'A wearable device that monitors vital signs and predicts health risks in real-time.',
    pitchDeckUrl: '#',
    achievements: 'Winner of the 2023 HealthTech Challenge.',
    image: 'startup-2',
  },
  {
    id: '3',
    name: 'GreenShift',
    founder: 'Carol White',
    industry: 'Sustainable Energy',
    description: 'Developing innovative solutions for affordable and efficient solar energy storage.',
    pitchDeckUrl: '#',
    achievements: 'Partnered with three major utility companies.',
    image: 'startup-3',
  },
  {
    id: '4',
    name: 'EduVerse',
    founder: 'David Green',
    industry: 'Educational Technology',
    description: 'An immersive VR platform for interactive and collaborative learning experiences.',
    pitchDeckUrl: '#',
    achievements: 'Pilot programs launched in 10 schools.',
    image: 'startup-4',
  },
];

export const mentors: Mentor[] = [
  {
    id: '1',
    name: 'Jane Doe',
    specialties: ['Product Management', 'Go-to-Market Strategy', 'FinTech'],
    bio: '20+ years in product leadership at top tech companies. Passionate about helping early-stage startups scale.',
    image: 'mentor-1',
  },
  {
    id: '2',
    name: 'John Smith',
    specialties: ['Fundraising', 'Venture Capital', 'SaaS'],
    bio: 'Former VC and two-time founder. Expert in raising Series A and B rounds for SaaS companies.',
    image: 'mentor-2',
  },
  {
    id: '3',
    name: 'Emily Chen',
    specialties: ['Marketing', 'Brand Building', 'HealthTech'],
    bio: 'Marketing executive with a track record of building globally recognized brands in the HealthTech space.',
    image: 'mentor-3',
  },
  {
    id: '4',
    name: 'Michael Brown',
    specialties: ['Engineering Management', 'AI/ML', 'EdTech'],
    bio: 'Leads AI research at a major EdTech firm. Advises on building and managing high-performing engineering teams.',
    image: 'mentor-4',
  },
];

export const investors: Investor[] = [
  {
    id: '1',
    name: 'Innovate Capital',
    interests: ['FinTech', 'AI/ML', 'Deep Tech'],
    bio: 'Early-stage venture fund focused on disruptive technologies. We invest in visionary founders changing the world.',
    image: 'investor-1',
  },
  {
    id: '2',
    name: 'Growth Ventures',
    interests: ['SaaS', 'Marketplaces', 'HealthTech'],
    bio: 'Series A and B fund partnering with companies that have proven product-market fit and are ready to scale.',
    image: 'investor-2',
  },
  {
    id: '3',
    name: 'Impact Fund',
    interests: ['Sustainable Energy', 'EdTech', 'Social Impact'],
    bio: 'We invest in companies that generate both strong financial returns and positive social or environmental impact.',
    image: 'investor-3',
  },
  {
    id: '4',
    name: 'Future Forward',
    interests: ['AI/ML', 'HealthTech', 'EdTech'],
    bio: 'Seed stage investors backing ambitious founders in rapidly growing technology sectors.',
    image: 'investor-4',
  },
];

export const news: NewsArticle[] = [
  {
    id: '1',
    title: 'FinTech Innovators Raises $5M in Series A Funding',
    source: 'TechCrunch',
    date: 'July 26, 2024',
    excerpt: 'The AI-powered personal finance platform, FinTech Innovators, announced a successful $5 million Series A round led by Growth Ventures.',
    image: 'news-1',
    url: '#',
  },
  {
    id: '2',
    title: 'How GreenShift is Revolutionizing Solar Storage',
    source: 'Wired',
    date: 'July 24, 2024',
    excerpt: 'An in-depth look at GreenShift\'s groundbreaking battery technology and its potential to reshape the sustainable energy landscape.',
    image: 'news-2',
    url: '#',
  },
  {
    id: '3',
    title: 'EduVerse Partners with 50 More Schools for VR Learning',
    source: 'EdSurge',
    date: 'July 22, 2024',
    excerpt: 'The EdTech startup is rapidly expanding its reach, bringing immersive virtual reality classrooms to thousands of new students this fall.',
    image: 'news-3',
    url: '#',
  },
];
