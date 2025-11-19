import { playlists, songs, user } from '@/lib/data';
import { PlaylistCard } from '@/components/PlaylistCard';
import { SongList } from '@/components/SongList';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { TrendingChart } from '@/components/TrendingChart';

const genres = [
  { name: 'Country', coverUrl: 'https://picsum.photos/seed/genre1/300/300', hint: 'acoustic guitar' },
  { name: 'Hip Hop & Rap', coverUrl: 'https://picsum.photos/seed/genre2/300/300', hint: 'dj setup' },
  { name: 'Folk', coverUrl: 'https://picsum.photos/seed/genre3/300/300', hint: 'bonfire singing' },
  { name: 'Pop', coverUrl: 'https://picsum.photos/seed/genre4/300/300', hint: 'concert crowd' },
  { name: 'Soul', coverUrl: 'https://picsum.photos/seed/genre5/300/300', hint: 'vintage microphone' },
];

export default function DashboardPage() {
  const featuredPlaylists = playlists.slice(0, 5);
  const trendingSongs = songs.sort((a, b) => b.plays - a.plays);
  const topTrendingSongs = trendingSongs.slice(0, 5);

  return (
    <div className="p-4 sm:p-6 space-y-8">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold">Chào buổi sáng, {user.displayName}</h1>
        <p className="text-muted-foreground">Hãy bắt đầu ngày mới với âm nhạc nào.</p>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Bảng Xếp Hạng Thịnh Hành</CardTitle>
              <CardDescription>Sự thay đổi lượt nghe của các bài hát hàng đầu trong tuần.</CardDescription>
          </CardHeader>
          <CardContent>
              <TrendingChart songs={trendingSongs.slice(0, 3)} />
          </CardContent>
      </Card>

      <div className="space-y-4">
         <h2 className="font-headline text-xl sm:text-2xl font-semibold">Danh sách phát nổi bật</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {featuredPlaylists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </div>
      
      <div className="mb-8">
        <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-4">Thể loại thịnh hành</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {genres.map((genre) => (
            <Card key={genre.name} className="group overflow-hidden transition-all duration-300 hover:bg-secondary hover:shadow-md cursor-pointer">
              <CardContent className="p-0">
                <Image
                  src={genre.coverUrl}
                  alt={genre.name}
                  width={300}
                  height={300}
                  className="aspect-square w-full rounded-md object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={genre.hint}
                />
                <h3 className="font-semibold p-3 sm:p-4 text-sm sm:text-base">{genre.name}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-4">Dành cho bạn</h2>
        <SongList songs={topTrendingSongs} />
      </div>
    </div>
  );
}
