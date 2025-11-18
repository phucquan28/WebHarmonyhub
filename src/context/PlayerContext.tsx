"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Song } from '@/lib/types';

interface PlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  playlist: Song[];
  playSong: (song: Song, playlist?: Song[]) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);

  const playSong = (song: Song, songList: Song[] = []) => {
    setCurrentSong(song);
    setIsPlaying(true);
    if (songList.length > 0) {
      setPlaylist(songList);
      setCurrentIndex(songList.findIndex(s => s.id === song.id));
    } else if (playlist.length === 0 || !playlist.find(s => s.id === song.id)) {
        setPlaylist([song]);
        setCurrentIndex(0);
    } else {
        // A song from the current playlist was clicked
        setCurrentIndex(playlist.findIndex(s => s.id === song.id));
    }
  };

  const togglePlay = () => {
    if (currentSong) {
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = () => {
    if (playlist.length > 0) {
      const nextIndex = (currentIndex + 1) % playlist.length;
      setCurrentSong(playlist[nextIndex]);
      setCurrentIndex(nextIndex);
      setIsPlaying(true);
    }
  };
  
  const playPrev = () => {
    if (playlist.length > 0) {
      const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
      setCurrentSong(playlist[prevIndex]);
      setCurrentIndex(prevIndex);
      setIsPlaying(true);
    }
  };

  return (
    <PlayerContext.Provider value={{ currentSong, isPlaying, playlist, playSong, togglePlay, playNext, playPrev }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (context === undefined) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};
