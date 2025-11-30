'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Loader2, Music, Search } from 'lucide-react';
import type { Song } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';
import { usePlayer } from '@/context/PlayerContext';
import { useFirestore } from '@/firebase';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { type SuggestSimilarSongsOutput } from '@/ai/flows/suggest-similar-songs';

type SuggestedSongsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  suggestions: SuggestSimilarSongsOutput['suggestions'];
  isLoading: boolean;
  currentSong: Song;
};

export function SuggestedSongsDialog({
  open,
  onOpenChange,
  suggestions,
  isLoading,
  currentSong,
}: SuggestedSongsDialogProps) {
  const { playSong } = usePlayer();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handlePlaySuggested = async (title: string, artist: string) => {
    // Try to find the song in the database
    const songsRef = collection(firestore, 'songs');
    const q = query(
      songsRef,
      where('title', '==', title),
      where('artist', '==', artist),
      limit(1)
    );

    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      const songDoc = querySnapshot.docs[0];
      const songData = { id: songDoc.id, ...songDoc.data() } as Song;
      playSong(songData);
      onOpenChange(false);
    } else {
      toast({
        variant: 'destructive',
        title: 'Không tìm thấy bài hát',
        description: `Bài hát "${title}" của ${artist} không có trong thư viện.`,
      });
    }
  };

  const handleSearchSong = (title: string, artist: string) => {
    const searchQuery = `${title} ${artist}`;
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
      searchQuery + ' music'
    )}`;
    window.open(googleSearchUrl, '_blank');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg h-[70vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Bài hát tương tự "{currentSong.title}"</DialogTitle>
          <DialogDescription>
            Đây là một số bài hát được AI gợi ý dựa trên bài hát bạn đang nghe.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 -mx-6 overflow-hidden">
          <ScrollArea className="h-full px-6">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : suggestions.length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                Không tìm thấy gợi ý nào.
              </div>
            ) : (
              <div className="space-y-3">
                {suggestions.map((song, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-md border bg-card hover:bg-muted"
                  >
                    <div className="flex items-center gap-4">
                      <Music className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-semibold">{song.title}</p>
                        <p className="text-sm text-muted-foreground">{song.artist}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handlePlaySuggested(song.title, song.artist)}
                        title="Phát bài hát này"
                      >
                        Phát
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSearchSong(song.title, song.artist)}
                        title="Tìm kiếm trên Google"
                      >
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Đóng
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
