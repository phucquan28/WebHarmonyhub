import { playlists, songs, user } from '@/lib/data';
import { PlaylistCard } from '@/components/PlaylistCard';
import { SongList } from '@/components/SongList';

export default function DashboardPage() {
  const featuredPlaylists = playlists.slice(0, 5);
  const trendingSongs = songs.sort((a, b) => b.plays - a.plays).slice(0, 5);

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-8">
        <h1 className="font-headline text-3xl font-bold">Chào buổi sáng, {user.displayName}</h1>
        <p className="text-muted-foreground">Hãy bắt đầu ngày mới với âm nhạc nào.</p>
      </div>

      <div className="mb-8">
        <h2 className="font-headline text-2xl font-semibold mb-4">Danh sách phát nổi bật</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {featuredPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-headline text-2xl font-semibold mb-4">Thịnh hành</h2>
        <SongList songs={trendingSongs} />
      </div>
    </div>
  );
}
