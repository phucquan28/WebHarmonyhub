'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Shuffle,
  Repeat,
  Volume2,
  Volume1,
  VolumeX,
  Heart,
  Sparkles,
} from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLikedSongs } from '@/context/LikedSongsContext';
import { AuthDialog } from './AuthDialog';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { SuggestedSongsDialog } from './SuggestedSongsDialog';
import type { Song } from '@/lib/types';
import {
  suggestSimilarSongs,
  type SuggestSimilarSongsOutput,
} from '@/ai/flows/suggest-similar-songs';

export function Player() {
  const { user, isUserLoading } = useUser();
  const { currentSong, isPlaying, togglePlay, playNext, playPrev } = usePlayer();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [duration, setDuration] = useState(0);
  const { likedSongs, toggleLike, isLoading: isLikedSongsLoading } = useLikedSongs();
  const [isAuthDialogOpen, setAuthDialogOpen] = useState(false);
  const [isSuggestionsOpen, setSuggestionsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestSimilarSongsOutput['suggestions']>([]);
  const [isGeneratingSuggestions, setIsGeneratingSuggestions] = useState(false);
  const { toast } = useToast();
  const router = useRouter();


  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(e => console.error('Audio play failed:', e));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
  }, [volume]);
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };
    const setAudioDuration = () => setDuration(audio.duration);
    const handleEnded = () => playNext();

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', setAudioDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', setAudioDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [playNext]);

  const handleAuthSuccess = () => {
    setAuthDialogOpen(false);
    toast({ title: 'Đăng nhập thành công!' });
    if(currentSong) {
        toggleLike(currentSong.id);
    }
    router.refresh();
  };

  const handleToggleLike = (songId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user || user.isAnonymous) {
      setAuthDialogOpen(true);
      return;
    }
    toggleLike(songId);
  };
  
  const handleProgressChange = (value: number[]) => {
    const audio = audioRef.current;
    if (audio) {
      const newTime = (value[0] / 100) * audio.duration;
      audio.currentTime = newTime;
    }
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0] / 100);
  };

  const handleGetSuggestions = async () => {
    if (!currentSong) return;

    setIsGeneratingSuggestions(true);
    setSuggestionsOpen(true);
    try {
      const result = await suggestSimilarSongs({
        title: currentSong.title,
        artist: currentSong.artist,
        genre: currentSong.genre,
        lyrics: currentSong.lyrics || '',
      });
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error('Error getting song suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Lỗi',
        description: 'Không thể tải gợi ý bài hát lúc này.',
      });
      setSuggestionsOpen(false);
    } finally {
      setIsGeneratingSuggestions(false);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  
  if (!currentSong) {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 h-24 border-t bg-background/80 p-2 sm:p-4 backdrop-blur-md flex items-center justify-center">
            <p className="text-muted-foreground">Chọn một bài hát để bắt đầu</p>
        </div>
    );
  }

  const isLiked = likedSongs?.has(currentSong.id);

  return (
    <>
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setAuthDialogOpen} onAuthSuccess={handleAuthSuccess} />
      {currentSong && (
        <SuggestedSongsDialog
          open={isSuggestionsOpen}
          onOpenChange={setSuggestionsOpen}
          suggestions={suggestions}
          isLoading={isGeneratingSuggestions}
          currentSong={currentSong}
        />
      )}
      <div
        className={cn(
          'fixed bottom-0 left-0 right-0 z-50 h-24 border-t bg-background/80 p-2 sm:p-4 backdrop-blur-md transition-transform duration-500',
          currentSong ? 'translate-y-0' : 'translate-y-full'
        )}
      >
        <audio ref={audioRef} src={currentSong.audioUrl} />
        <div className="grid h-full grid-cols-[auto_1fr_auto] sm:grid-cols-3 items-center gap-4">
          <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
            <Image
              src={currentSong.coverUrl}
              alt={currentSong.title}
              width={56}
              height={56}
              className="h-10 w-10 sm:h-14 sm:w-14 rounded-md object-cover"
              data-ai-hint="album cover"
            />
            <div className="overflow-hidden whitespace-nowrap">
              <p className="font-semibold text-sm sm:text-base truncate">{currentSong.title}</p>
              <p className="text-xs sm:text-sm text-muted-foreground truncate">{currentSong.artist}</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-1 sm:gap-4">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:flex">
                <Shuffle className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={playPrev}>
                <SkipBack className="h-5 w-5" />
              </Button>
              <Button size="icon" className="h-10 w-10 rounded-full" onClick={togglePlay}>
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={playNext}>
                <SkipForward className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground hidden sm:flex">
                <Repeat className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex w-full max-w-xl items-center gap-2 absolute bottom-1 sm:static w-[calc(100%-1rem)] sm:w-full">
              <span className="text-xs text-muted-foreground hidden sm:inline">{formatTime(audioRef.current?.currentTime ?? 0)}</span>
              <Slider
                value={[progress]}
                onValueChange={handleProgressChange}
                className="w-full"
              />
              <span className="text-xs text-muted-foreground hidden sm:inline">{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" size="icon" onClick={handleGetSuggestions} title="Gợi ý bài hát tương tự">
              <Sparkles className="h-5 w-5 text-muted-foreground hover:text-primary" />
            </Button>
            <Button variant="ghost" size="icon" onClick={(e) => handleToggleLike(currentSong.id, e)} disabled={isLikedSongsLoading}>
                <Heart
                  className={cn(
                    'h-5 w-5 transition-colors',
                    isLiked ? 'text-primary fill-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                />
            </Button>
            <div className="hidden sm:flex items-center gap-2">
                <VolumeIcon className="h-5 w-5 text-muted-foreground" />
                <Slider
                    defaultValue={[50]}
                    onValueChange={handleVolumeChange}
                    className="w-24"
                />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
