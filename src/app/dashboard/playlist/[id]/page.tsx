import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Clock, ListMusic } from 'lucide-react';
import { getPlaylistById, getSongsByIds } from '@/lib/data';
import { SongList } from '@/components/SongList';

export default function PlaylistPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const playlist = getPlaylistById(id);

  if (!playlist) {
    notFound();
  }

  const playlistSongs = getSongsByIds(playlist.songs);
  const totalDuration = playlistSongs.reduce((acc, song) => acc + song.duration, 0);
  const totalMinutes = Math.floor(totalDuration / 60);

  return (
    <div className="relative">
      <div
        className="absolute top-0 left-0 w-full h-96 -z-10"
        style={{
          background: `linear-gradient(to bottom, ${playlist.color}aa 0%, transparent 100%)`,
        }}
      />
      <div className="p-4 sm:p-6">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 pt-16 pb-8">
          <Image
            src={playlist.coverUrl}
            alt={playlist.name}
            width={200}
            height={200}
            className="w-48 h-48 md:w-52 md:h-52 object-cover rounded-lg shadow-2xl"
            priority
            data-ai-hint="album cover"
          />
          <div>
            <p className="text-sm font-bold">Danh sách phát</p>
            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-extrabold break-words">
              {playlist.name}
            </h1>
            <p className="mt-4 text-muted-foreground">{playlist.description}</p>
            <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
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
