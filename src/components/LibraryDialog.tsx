'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { artists, playlists as initialPlaylists } from '@/lib/data';
import { PlaylistCard } from './PlaylistCard';
import Image from 'next/image';
import { Card, CardContent } from './ui/card';
import { usePlaylist } from '@/context/PlaylistContext';

type LibraryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function LibraryDialog({ open, onOpenChange }: LibraryDialogProps) {
  const { playlists } = usePlaylist();
  const userPlaylists = playlists.filter(p => p.ownerId === 'user-1');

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
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {userPlaylists.map((playlist) => (
                    <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
             </div>
          </TabsContent>
          <TabsContent value="artists" className="flex-1 overflow-auto mt-4">
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {artists.map(artist => (
                    <div key={artist.id} className="flex flex-col items-center gap-2">
                         <Image src={artist.photoUrl} alt={artist.name} width={100} height={100} className="w-24 h-24 rounded-full object-cover" data-ai-hint="artist portrait"/>
                         <span className="text-sm font-medium text-center truncate w-full">{artist.name}</span>
                    </div>
                ))}
            </div>
          </TabsContent>
          <TabsContent value="albums" className="flex-1 overflow-auto mt-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {initialPlaylists.slice(0, 4).map((playlist) => (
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
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
