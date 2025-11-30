'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Playlist, Song } from '@/lib/types';
import { usePlayer } from '@/context/PlayerContext';
import { useFirestore } from '@/firebase';
import { getSongsByIds } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type PlaylistCardProps = {
  playlist: Playlist;
};

export function PlaylistCard({ playlist }: PlaylistCardProps) {
  const { playSong } = usePlayer();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handlePlayPlaylist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!playlist.songs || playlist.songs.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Danh sách phát trống',
        description: 'Thêm một số bài hát để bắt đầu phát.',
      });
      return;
    }

    const playlistSongs: Song[] = await getSongsByIds(firestore, playlist.songs);
    if (playlistSongs.length > 0) {
      playSong(playlistSongs[0], playlistSongs);
    } else {
        toast({
            variant: 'destructive',
            title: 'Lỗi tải bài hát',
            description: 'Không thể tải các bài hát cho danh sách phát này.',
          });
    }
  };

  const playlistLink = `/playlist/${playlist.ownerId}/${playlist.id}`;

  return (
    <Link href={playlistLink} className="group block">
      <Card className={cn("overflow-hidden transition-all duration-300 hover:bg-secondary hover:shadow-md card-glow-border")}>
        <CardContent className="p-4">
          <div className="relative">
            <Image
              src={playlist.coverUrl}
              alt={playlist.name}
              width={300}
              height={300}
              className="aspect-square w-full rounded-md object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="album cover"
            />
            <Button
              size="icon"
              className="absolute bottom-2 right-2 h-10 w-10 rounded-full bg-primary shadow-lg opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bottom-4"
              aria-label={`Phát ${playlist.name}`}
              onClick={handlePlayPlaylist}
            >
              <Play className="h-5 w-5 fill-primary-foreground text-primary-foreground" />
            </Button>
          </div>
          <h3 className="font-headline mt-4 text-base font-semibold truncate">{playlist.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground truncate">{playlist.description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
