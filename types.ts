
export interface NavItem {
  title: string;
  path: string;
  subItems?: NavItem[];
}

export interface Member {
  id: string;
  name: string;
  designation: string;
  location: string;
  contact?: string;
  email?: string;
  image?: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  image: string;
  gallery?: string[];
  path: string;
}

export interface Achievement {
  id: string;
  title: string;
  impact: string;
  description: string;
  image: string;
  date?: string;
  gallery?: string[];
  path: string;
  content?: string[];
  stats?: { label: string; value: string; icon?: string }[];
  pdfUrl?: string;
}
