'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Playlist } from '@/lib/types';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

interface PlaylistContextType {
  playlists: Playlist[] | null;
  isLoading: boolean;
  addPlaylist: (playlist: Playlist) => void;
  updatePlaylist: (id: string, updatedPlaylist: Partial<Playlist>) => void;
  deletePlaylist: (id: string) => void;
  getPlaylistById: (ownerId: string, id: string) => Playlist | undefined;
}

const PlaylistContext = createContext<PlaylistContextType | undefined>(undefined);

export const PlaylistProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useUser();
  const firestore = useFirestore();

  const userPlaylistsQuery = useMemoFirebase(() => 
    user && !user.isAnonymous ? query(collection(firestore, 'users', user.uid, 'playlists')) : null,
    [user, firestore]
  );
  
  const { data: userPlaylists, isLoading: userPlaylistsLoading } = useCollection<Playlist>(userPlaylistsQuery);
  
  const systemPlaylistsQuery = useMemoFirebase(
    () => query(collection(firestore, 'playlists'), where('ownerId', '==', 'system')),
    [firestore]
  );
  
  const { data: systemPlaylists, isLoading: systemPlaylistsLoading } = useCollection<Playlist>(systemPlaylistsQuery);
  
  const allPlaylists = React.useMemo(() => {
    const userP = userPlaylists || [];
    const systemP = systemPlaylists || [];
    return [...userP, ...systemP];
  }, [userPlaylists, systemPlaylists]);

  // The actions are now dummy functions as they are handled directly in components
  // that call Firestore. This context mainly serves as a data provider now.
  const addPlaylist = (playlist: Playlist) => {};
  const updatePlaylist = (id: string, updatedPlaylist: Partial<Playlist>) => {};
  const deletePlaylist = (id: string) => {};

  const getPlaylistById = (ownerId: string, id: string) => {
    if (ownerId === 'system') {
        return systemPlaylists?.find(p => p.id === id);
    }
    return userPlaylists?.find(p => p.id === id);
  }

  return (
    <PlaylistContext.Provider value={{ playlists: allPlaylists, isLoading: userPlaylistsLoading || systemPlaylistsLoading, addPlaylist, updatePlaylist, deletePlaylist, getPlaylistById }}>
      {children}
    </PlaylistContext.Provider>
  );
};

export const usePlaylist = () => {
  const context = useContext(PlaylistContext);
  if (context === undefined) {
    throw new Error('usePlaylist must be used within a PlaylistProvider');
  }
  return context;
};
