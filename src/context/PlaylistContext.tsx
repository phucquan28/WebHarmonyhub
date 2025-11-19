
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Playlist } from '@/lib/types';
import { playlists as initialPlaylists } from '@/lib/data';

interface PlaylistContextType {
  playlists: Playlist[];
  addPlaylist: (playlist: Playlist) => void;
  updatePlaylist: (id: string, updatedPlaylist: Playlist) => void;
  deletePlaylist: (id: string) => void;
  getPlaylistById: (id: string) => Playlist | undefined;
}

const PlaylistContext = createContext<PlaylistContextType | undefined>(undefined);

export const PlaylistProvider = ({ children }: { children: ReactNode }) => {
  const [playlists, setPlaylists] = useState<Playlist[]>(initialPlaylists);

  const addPlaylist = (playlist: Playlist) => {
    setPlaylists(prevPlaylists => [...prevPlaylists, playlist]);
  };
  
  const updatePlaylist = (id: string, updatedPlaylist: Playlist) => {
    setPlaylists(prevPlaylists => 
      prevPlaylists.map(p => (p.id === id ? updatedPlaylist : p))
    );
  };
  
  const deletePlaylist = (id: string) => {
    setPlaylists(prevPlaylists => prevPlaylists.filter(p => p.id !== id));
  };
  
  const getPlaylistById = (id: string) => {
    return playlists.find(p => p.id === id);
  }

  return (
    <PlaylistContext.Provider value={{ playlists, addPlaylist, updatePlaylist, deletePlaylist, getPlaylistById }}>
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
