export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  about: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  stats: Stat[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
  note: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  imageUrl: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: SkillGroup[];
  experience: Experience[];
  education: Education[];
  certifications: string[];
  projects: Project[];
}
