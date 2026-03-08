export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  isVerified: boolean;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  timestamp: Date;
  category: 'friends' | 'communities' | 'learning' | 'suggested';
  community?: string;
  reactions: {
    helpful: number;
    learned: number;
    inspired: number;
  };
  comments: Comment[];
  savedCount: number;
  educationalValue?: number;
  reasonForRecommendation?: string;
}

export interface Reel {
  id: string;
  author: User;
  videoUrl: string;
  thumbnail: string;
  title: string;
  description: string;
  duration: number;
  topic: string;
  mood: 'relax' | 'learn' | 'inspire' | 'connect';
  hashtags: string[];
  location?: string;
  audio?: string;
  views: number;
  timestamp: Date;
  isTrending: boolean;
  educationalValue?: number;
  communityTag?: string;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  timestamp: Date;
  likes: number;
}

export interface Community {
  id: string;
  name: string;
  icon: string;
  description: string;
  memberCount: number;
  postsCount: number;
  isJoined: boolean;
  color: string;
}

export interface SavedCollection {
  id: string;
  name: string;
  type: 'learn-later' | 'inspiration' | 'recipes' | 'fitness' | 'travel' | 'custom';
  itemCount: number;
  items: Post[];
}
