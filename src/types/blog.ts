export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  author: string;
  authorRole: string;
  date: string;
  image: string;
  category: string;
  tags: string[];
  featured: boolean;
  content: string;
  readingTime: string;
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  author: string;
  authorRole: string;
  date: string;
  image: string;
  category: string;
  tags: string[];
  featured: boolean;
}