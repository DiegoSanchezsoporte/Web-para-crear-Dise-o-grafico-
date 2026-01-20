
export enum DesignType {
  FLYER = 'Flyer',
  BUSINESS_CARD = 'Business Card',
  SOCIAL_POST = 'Social Media Post',
  BANNER = 'Web Banner'
}

export interface DesignElement {
  id: string;
  type: 'text' | 'image' | 'shape';
  content: string;
  x: number;
  y: number;
  fontSize?: number;
  color?: string;
  fontWeight?: string;
  fontFamily?: string;
  rotation?: number;
  width?: number;
  height?: number;
}

export interface DesignProject {
  id: string;
  title: string;
  niche: string;
  type: DesignType;
  backgroundImage: string;
  elements: DesignElement[];
  createdAt: number;
  updatedAt: number;
}

export interface User {
  username: string;
  isAuthenticated: boolean;
}
