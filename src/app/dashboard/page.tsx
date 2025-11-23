'use client';
import { useEffect } from 'react';
import { useUser, useCollection, useMemoFirebase } from '@/firebase';
import { PlaylistCard } from '@/components/PlaylistCard';
import { SongList } from '@/components/SongList';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { TrendingChart } from '@/components/TrendingChart';
import { useFirestore } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

const genres = [
  { name: 'Country', coverUrl: 'https://picsum.photos/seed/genre1/300/300', hint: 'acoustic guitar' },
  { name: 'Hip Hop & Rap', coverUrl: 'https://picsum.photos/seed/genre2/300/300', hint: 'dj setup' },
  { name: 'Folk', coverUrl: 'https://picsum.photos/seed/genre3/300/300', hint: 'bonfire singing' },
  { name: 'Pop', coverUrl: 'https://picsum.photos/seed/genre4/300/300', hint: 'concert crowd' },
  { name: 'Soul', coverUrl: 'https://picsum.photos/seed/genre5/300/300', hint: 'vintage microphone' },
];

export default function DashboardPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

  const playlistsQuery = useMemoFirebase(
    () => (user ? query(collection(firestore, 'playlists'), where('ownerId', '==', 'system'), limit(5)) : null),
    [firestore, user]
  );
  const { data: playlists, isLoading: playlistsLoading } = useCollection(playlistsQuery);
  
  const songsQuery = useMemoFirebase(
      () => (user ? query(collection(firestore, 'songs'), orderBy('plays', 'desc'), limit(10)) : null),
      [firestore, user]
  );
  const { data: songs, isLoading: songsLoading } = useCollection(songsQuery);
  
  const trendingSongs = songs || [];
  const topTrendingSongs = trendingSongs.slice(0, 5);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-8">
      <Card>
          <CardHeader>
              <CardTitle>Bảng Xếp Hạng Thịnh Hành</CardTitle>
              <CardDescription>Sự thay đổi lượt nghe của các bài hát hàng đầu trong tuần.</CardDescription>
          </CardHeader>
          <CardContent>
            {songsLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <TrendingChart songs={trendingSongs.slice(0, 3)} />
            )}
          </CardContent>
      </Card>

      <div className="space-y-4">
         <h2 className="font-headline text-xl sm:text-2xl font-semibold">Danh sách phát nổi bật</h2>
         {playlistsLoading ? (
           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
             {Array.from({ length: 5 }).map((_, i) => (
               <div key={i} className="space-y-2">
                 <Skeleton className="aspect-square w-full" />
                 <Skeleton className="h-4 w-3/4" />
                 <Skeleton className="h-4 w-1/2" />
               </div>
             ))}
           </div>
         ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {playlists?.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
         )}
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
        {songsLoading ? <Skeleton className="h-48 w-full" /> : <SongList songs={topTrendingSongs} />}
      </div>
    </div>
  );
}
