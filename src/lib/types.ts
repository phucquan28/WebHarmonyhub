export type Song = {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number; // tính bằng giây
  coverUrl: string;
  audioUrl: string;
  plays: number;
  lyrics?: string;
  createdAt: string;
};

export type Artist = {
  id: string;
  name: string;
  photoUrl: string;
  bio: string;
  popularSongs: string[];
  createdAt: string;
};

export type Playlist = {
  id: string;
  name:string;
  description: string;
  ownerId: string;
  coverUrl: string;
  songs: string[]; // mảng các songId
  color?: string;
  createdAt: string;
};

export type User = {
  id: string;
  displayName: string;
  email: string;
  avatarUrl: string;
  favorites: string[];
  createdAt: string;
};

// This represents the user document in Firestore
export type UserProfile = {
  id: string;
  displayName: string;
  email: string;
  avatarUrl?: string;
  favorites?: string[]; // array of song IDs
  createdAt: string;
};
