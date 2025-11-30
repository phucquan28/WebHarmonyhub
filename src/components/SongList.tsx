'use client';

import { Clock, Play, Headphones, Heart } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { Song } from '@/lib/types';
import { usePlayer } from '@/context/PlayerContext';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useLikedSongs } from '@/context/LikedSongsContext';
import { Skeleton } from './ui/skeleton';
import { useUser } from '@/firebase';
import { useState } from 'react';
import { AuthDialog } from './AuthDialog';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

type SongListProps = {
  songs: Song[];
};

const AnimatedEq = () => (
    <div className="flex w-full items-end gap-px h-full">
        <span className="eq-bar" style={{ animationDelay: '0.1s' }}></span>
        <span className="eq-bar" style={{ animationDelay: '0.2s' }}></span>
        <span className="eq-bar" style={{ animationDelay: '0.3s' }}></span>
        <span className="eq-bar" style={{ animationDelay: '0.4s' }}></span>
    </div>
);


export function SongList({ songs }: SongListProps) {
  const { playSong, currentSong } = usePlayer();
  const { likedSongs, toggleLike, isLoading: isLikedSongsLoading } = useLikedSongs();
  const { user } = useUser();
  const [isAuthDialogOpen, setAuthDialogOpen] = useState(false);
  const [songToLike, setSongToLike] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const handleToggleLike = (songId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user || user.isAnonymous) {
      setSongToLike(songId);
      setAuthDialogOpen(true);
      return;
    }
    toggleLike(songId);
  };
  
  const handleAuthSuccess = () => {
    setAuthDialogOpen(false);
    toast({ title: "Đăng nhập thành công!" });
    if (songToLike) {
      toggleLike(songToLike);
      setSongToLike(null);
    }
    router.refresh();
  };


  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  
  const formatPlays = (plays: number) => {
    if (plays >= 1000000) {
      return `${(plays / 1000000).toFixed(1)}M`;
    }
    if (plays >= 1000) {
      return `${(plays / 1000).toFixed(1)}K`;
    }
    return plays;
  };

  if (!songs) {
    return null;
  }
  
  if(songs.length === 0) {
    return <div className="text-center text-muted-foreground py-8">Không có bài hát nào để hiển thị.</div>
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <>
    <AuthDialog open={isAuthDialogOpen} onOpenChange={setAuthDialogOpen} onAuthSuccess={handleAuthSuccess} />
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">#</TableHead>
          <TableHead>Tiêu đề</TableHead>
          <TableHead className="hidden md:table-cell">Album</TableHead>
          <TableHead className="hidden sm:table-cell">Lượt nghe</TableHead>
          <TableHead className="text-right w-24">
            <Clock className="inline-block h-4 w-4" />
          </TableHead>
        </TableRow>
      </TableHeader>
      <motion.tbody
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {songs.map((song, index) => {
          const isActive = currentSong?.id === song.id;
          const isLiked = likedSongs?.has(song.id);
          return (
            <motion.tr
              key={song.id}
              className="group cursor-pointer"
              onClick={() => playSong(song, songs)}
              data-state={isActive ? 'selected' : undefined}
              variants={itemVariants}
              as={TableRow}
            >
              <TableCell className="font-medium">
                <div className="relative flex h-5 w-5 items-center justify-center">
                  <span
                    className={cn(
                      'absolute transition-opacity',
                      isActive ? 'opacity-0 group-hover:opacity-0' : 'opacity-100 group-hover:opacity-0'
                    )}
                  >
                    {index + 1}
                  </span>
                  {isActive ? (
                    <div className="h-4 w-4">
                      <AnimatedEq />
                    </div>
                  ) : (
                    <Play className="absolute h-4 w-4 text-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-4">
                  <Image
                    src={song.coverUrl}
                    alt={song.title}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-md object-cover"
                    data-ai-hint="album cover"
                  />
                  <div>
                    <div className={cn('font-medium', isActive && 'text-primary')}>{song.title}</div>
                    <div className="text-sm text-muted-foreground">{song.artist}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell text-muted-foreground">{song.album}</TableCell>
              <TableCell className="hidden sm:table-cell text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Headphones className="h-4 w-4" />
                  {formatPlays(song.plays)}
                </div>
              </TableCell>
              <TableCell className="text-right text-muted-foreground">
                <div className="flex items-center justify-end gap-4">
                  {isLikedSongsLoading && user && !user.isAnonymous ? <Skeleton className="h-4 w-4"/> : (
                    <Heart
                      className={cn(
                        'h-4 w-4 text-muted-foreground transition-opacity hover:text-primary hover:fill-primary',
                        !user || user.isAnonymous ? 'opacity-0 group-hover:opacity-100' : 'opacity-100',
                        isLiked && 'text-primary fill-primary'
                      )}
                      onClick={(e) => handleToggleLike(song.id, e)}
                    />
                  )}
                  <span>{formatDuration(song.duration)}</span>
                </div>
              </TableCell>
            </motion.tr>
          );
        })}
      </motion.tbody>
    </Table>
    </>
  );
}
