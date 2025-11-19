'use client';

import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Clock, ListMusic } from 'lucide-react';
import { getSongsByIds } from '@/lib/data';
import { SongList } from '@/components/SongList';
import { usePlaylist } from '@/context/PlaylistContext';
import { useEffect, useState } from 'react';
import type { Playlist } from '@/lib/types';

export default function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const { getPlaylistById } = usePlaylist();
  const [playlist, setPlaylist] = useState<Playlist | undefined>(undefined);

  useEffect(() => {
    const foundPlaylist = getPlaylistById(id);
    if (!foundPlaylist) {
      notFound();
    }
    setPlaylist(foundPlaylist);
  }, [id, getPlaylistById]);

  if (!playlist) {
    return null; // Or a loading spinner
  }

  const playlistSongs = getSongsByIds(playlist.songs);
  const totalDuration = playlistSongs.reduce((acc, song) => acc + song.duration, 0);
  const totalMinutes = Math.floor(totalDuration / 60);

  return (
    <div className="relative">
      <div
        className="absolute top-0 left-0 w-full h-64 sm:h-80 md:h-96 -z-10"
        style={{
          background: `linear-gradient(to bottom, ${playlist.color}aa 0%, transparent 100%)`,
        }}
      />
      <div className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6 pt-12 sm:pt-16 pb-8">
          <Image
            src={playlist.coverUrl}
            alt={playlist.name}
            width={200}
            height={200}
            className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 object-cover rounded-lg shadow-2xl"
            priority
            data-ai-hint="album cover"
          />
          <div className="text-center sm:text-left">
            <p className="text-xs sm:text-sm font-bold">Danh sách phát</p>
            <h1 className="font-headline text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold break-words">
              {playlist.name}
            </h1>
            <p className="mt-2 sm:mt-4 text-sm text-muted-foreground">{playlist.description}</p>
            <div className="mt-2 flex items-center justify-center sm:justify-start gap-4 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <ListMusic className="h-4 w-4" />
                <span>{playlist.songs.length} bài hát,</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>khoảng {totalMinutes} phút</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <SongList songs={playlistSongs} />
        </div>
      </div>
    </div>
  );
}
