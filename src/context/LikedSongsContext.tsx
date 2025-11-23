'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import type { Song, UserProfile } from '@/lib/types';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, where, updateDoc } from 'firebase/firestore';

interface LikedSongsContextType {
  likedSongs: Set<string> | undefined;
  songs: Song[];
  toggleLike: (songId: string) => void;
  isLoading: boolean;
}

const LikedSongsContext = createContext<LikedSongsContextType | undefined>(undefined);

export const LikedSongsProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useUser();
  const firestore = useFirestore();
  
  const userDocRef = useMemoFirebase(
    () => (user && !user.isAnonymous ? doc(firestore, 'users', user.uid) : null),
    [user, firestore]
  );
  
  const { data: userData, isLoading: isUserLoading } = useDoc<UserProfile>(userDocRef);
  
  const likedSongsSet = React.useMemo(() => {
    if (!user || user.isAnonymous || !userData) return new Set<string>();
    return userData.favoriteSongIds ? new Set(userData.favoriteSongIds) : new Set();
  }, [userData, user]);

  const likedSongsQuery = useMemoFirebase(() => {
    if (!firestore || likedSongsSet.size === 0) return null;
    const likedSongsIds = Array.from(likedSongsSet).slice(0, 30);
    if(likedSongsIds.length === 0) return null;
    return query(collection(firestore, 'songs'), where('id', 'in', likedSongsIds));
  }, [firestore, likedSongsSet]);

  const { data: likedSongsData, isLoading: isSongsLoading } = useCollection<Song>(likedSongsQuery);

  const toggleLike = (songId: string) => {
    if (!user || user.isAnonymous || !userDocRef) return;
    
    const newLikedSongs = new Set(likedSongsSet);
    
    if (newLikedSongs.has(songId)) {
      newLikedSongs.delete(songId);
    } else {
      newLikedSongs.add(songId);
    }
    
    const updatedFavorites = Array.from(newLikedSongs);
    updateDoc(userDocRef, { favoriteSongIds: updatedFavorites });
  };
  
  const isLoading = isUserLoading || isSongsLoading;

  return (
    <LikedSongsContext.Provider value={{ likedSongs: likedSongsSet, songs: likedSongsData || [], toggleLike, isLoading }}>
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
