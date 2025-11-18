"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { user } from '@/lib/data';

interface LikedSongsContextType {
  likedSongs: Set<string>;
  toggleLike: (songId: string) => void;
}

const LikedSongsContext = createContext<LikedSongsContextType | undefined>(undefined);

export const LikedSongsProvider = ({ children }: { children: ReactNode }) => {
  const [likedSongs, setLikedSongs] = useState(new Set(user.favorites));

  const toggleLike = (songId: string) => {
    setLikedSongs(prevLikedSongs => {
      const newLikedSongs = new Set(prevLikedSongs);
      if (newLikedSongs.has(songId)) {
        newLikedSongs.delete(songId);
      } else {
        newLikedSongs.add(songId);
      }
      // In a real app, you would also update user.favorites in the backend.
      // For this mock, we can update the imported user object, but this is not a good practice in real apps.
      user.favorites = Array.from(newLikedSongs);
      return newLikedSongs;
    });
  };

  return (
    <LikedSongsContext.Provider value={{ likedSongs, toggleLike }}>
      {children}
    </LikedSongsContext.Provider>
  );
};

export const useLikedSongs = () => {
  const context = useContext(LikedSongsContext);
  if (context === undefined) {
    throw new Error('useLikedSongs must be used within a LikedSongsProvider');
  }
  return context;
};
