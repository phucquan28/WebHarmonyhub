'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaylistCard } from './PlaylistCard';
import Image from 'next/image';
import { Card, CardContent } from './ui/card';
import { usePlaylist } from '@/context/PlaylistContext';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Artist, Playlist } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

type LibraryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function LibraryDialog({ open, onOpenChange }: LibraryDialogProps) {
  const { user } = useUser();
  const { playlists, isLoading: playlistsLoading } = usePlaylist();
  const firestore = useFirestore();

  const artistsQuery = useMemoFirebase(() => user ? collection(firestore, 'artists') : null, [firestore, user]);
  const { data: artists, isLoading: artistsLoading } = useCollection<Artist>(artistsQuery);

  const albumsQuery = useMemoFirebase(() => user ? query(collection(firestore, 'playlists'), where('ownerId', '==', 'system')) : null, [firestore, user]);
  const { data: albums, isLoading: albumsLoading } = useCollection<Playlist>(albumsQuery);

  const userPlaylists = playlists?.filter(p => p.ownerId !== 'system') || [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Thư viện</DialogTitle>
          <DialogDescription>
            Tất cả nhạc và danh sách phát của bạn ở một nơi.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="playlists" className="flex-1 flex flex-col min-h-0">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="playlists">Danh sách phát</TabsTrigger>
            <TabsTrigger value="artists">Nghệ sĩ</TabsTrigger>
            <TabsTrigger value="albums">Album</TabsTrigger>
          </TabsList>
          <TabsContent value="playlists" className="flex-1 overflow-auto mt-4">
             {playlistsLoading ? (
               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                      <Skeleton className="aspect-square w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))}
               </div>
             ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {userPlaylists.map((playlist) => (
                      <PlaylistCard key={playlist.id} playlist={playlist} />
                  ))}
              </div>
             )}
          </TabsContent>
          <TabsContent value="artists" className="flex-1 overflow-auto mt-4">
             {artistsLoading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                     <div key={i} className="flex flex-col items-center gap-2">
                       <Skeleton className="w-24 h-24 rounded-full" />
                       <Skeleton className="h-4 w-20" />
                    </div>
                  ))}
                </div>
             ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {artists?.map(artist => (
                      <div key={artist.id} className="flex flex-col items-center gap-2">
                           <Image src={artist.photoUrl} alt={artist.name} width={100} height={100} className="w-24 h-24 rounded-full object-cover" data-ai-hint="artist portrait"/>
                           <span className="text-sm font-medium text-center truncate w-full">{artist.name}</span>
                      </div>
                  ))}
              </div>
             )}
          </TabsContent>
          <TabsContent value="albums" className="flex-1 overflow-auto mt-4">
            {albumsLoading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="space-y-2">
                        <Skeleton className="aspect-square w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    ))}
                </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {albums?.map((playlist) => (
                  <Card key={playlist.id} className="overflow-hidden">
                    <CardContent className="p-0">
                      <Image
                        src={playlist.coverUrl}
                        alt={playlist.name}
                        width={200}
                        height={200}
                        className="aspect-square w-full object-cover"
                        data-ai-hint="album cover"
                      />
                      <div className="p-3">
                        <h3 className="font-semibold truncate">{playlist.name}</h3>
                        <p className="text-xs text-muted-foreground">Album</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
