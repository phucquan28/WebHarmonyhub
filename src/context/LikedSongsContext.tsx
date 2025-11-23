'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import type { Song } from '@/lib/types';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, where } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase';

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
  
  const userFavoritesQuery = useMemoFirebase(
    () => user && !user.isAnonymous ? query(collection(firestore, 'users'), where('__name__', '==', user.uid)) : null,
    [user, firestore]
  );
  
  // Fetch the user's document to get the list of favorite song IDs
  const { data: userData, isLoading: isUserLoading } = useCollection<{ favorites: string[] }>(userFavoritesQuery);
  
  const likedSongsSet = React.useMemo(() => {
    if (!user || user.isAnonymous) return new Set<string>();
    const currentUserData = userData?.[0];
    return currentUserData ? new Set(currentUserData.favorites) : new Set();
  }, [userData, user]);

  const likedSongsQuery = useMemoFirebase(() => {
    if (!firestore || likedSongsSet.size === 0) return null;
    // Firestore 'in' query is limited to 30 items.
    return query(collection(firestore, 'songs'), where('__name__', 'in', Array.from(likedSongsSet).slice(0, 30)));
  }, [firestore, likedSongsSet]);

  const { data: likedSongsData, isLoading: isSongsLoading } = useCollection<Song>(likedSongsQuery);

  const toggleLike = (songId: string) => {
    if (!user || user.isAnonymous) return;
    const userRef = doc(firestore, 'users', user.uid);
    const newLikedSongs = new Set(likedSongsSet);
    
    let updatedFavorites: string[];

    if (newLikedSongs.has(songId)) {
      newLikedSongs.delete(songId);
      updatedFavorites = Array.from(newLikedSongs);
    } else {
      newLikedSongs.add(songId);
      updatedFavorites = Array.from(newLikedSongs);
    }

    setDocumentNonBlocking(userRef, { favorites: updatedFavorites }, { merge: true });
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
