export interface UserProfile {
  name: string;
  title: string;
  phone: string;
  birthDate: string;
  address: string;
  email: string;
  avatar: string;
}
export interface Skill {
  id: string;
  color: 'brown' | 'pink' | 'green' | 'purple' | 'blue' | 'orange';
  title: string;
  content: string;
  icon?: string;
}
export interface AboutData {
  description: string;
  skills: Skill[];
}
export interface Blog {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  description: string;
}