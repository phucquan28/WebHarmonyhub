import { songs } from '@/lib/data';
import { SongList } from '@/components/SongList';
import { TrendingChart } from '@/components/TrendingChart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ChartPage() {
  const trendingSongs = songs.sort((a, b) => b.plays - a.plays);

  return (
    <div className="p-4 sm:p-6 space-y-8">
      <div>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary">#HarmonyHubChart</h1>
        <p className="text-muted-foreground">Bảng xếp hạng các bài hát thịnh hành nhất.</p>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Biểu đồ Lượt nghe</CardTitle>
              <CardDescription>Sự thay đổi lượt nghe của các bài hát hàng đầu.</CardDescription>
          </CardHeader>
          <CardContent>
              <TrendingChart songs={trendingSongs.slice(0, 3)} />
          </CardContent>
      </Card>

      <div>
        <h2 className="font-headline text-xl sm:text-2xl font-semibold mb-4">Top 100 Bài Hát</h2>
        <SongList songs={trendingSongs} />
      </div>
    </div>
  );
}
