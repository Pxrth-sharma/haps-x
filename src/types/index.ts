export type Startup = {
  id: string;
  name: string;
  founder: string;
  industry: string;
  description: string;
  pitchDeckUrl: string;
  achievements: string;
  image: string;
};

export type Mentor = {
  id: string;
  name: string;
  specialties: string[];
  bio: string;
  image: string;
};

export type Investor = {
  id:string;
  name: string;
  interests: string[];
  bio: string;
  image: string;
};

export type NewsArticle = {
  id: string;
  title: string;
  source: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  url: string;
};
