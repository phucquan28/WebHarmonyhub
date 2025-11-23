'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { SongList } from './SongList';
import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import type { Song } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

type SearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useUser();
  const firestore = useFirestore();

  const allSongsQuery = useMemoFirebase(() => user ? collection(firestore, 'songs') : null, [user, firestore]);
  const { data: allSongs, isLoading: songsLoading } = useCollection<Song>(allSongsQuery);

  const recentSearches = ['Synthwave', 'Lo-fi beats', 'Rock anthems'];

  const filteredSongs =
    allSongs?.filter(
      (song) =>
        song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
        song.album.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Tìm kiếm</DialogTitle>
          <DialogDescription>
            Tìm bài hát, nghệ sĩ hoặc danh sách phát yêu thích của bạn.
          </DialogDescription>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Bạn muốn nghe gì?"
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex-1 overflow-auto -mx-6 px-6">
          {!searchTerm && (
            <div className="flex flex-wrap gap-2 mb-4">
              <h4 className="text-sm font-medium text-muted-foreground w-full mb-1">
                Tìm kiếm gần đây
              </h4>
              {recentSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchTerm(term)}
                  className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full hover:bg-secondary/80"
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          <h4 className="text-sm font-medium text-muted-foreground mb-2">
            {searchTerm ? 'Kết quả tìm kiếm' : 'Bài hát nổi bật'}
          </h4>
          {songsLoading ? (
             <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
             </div>
          ) : (
            <SongList songs={searchTerm ? filteredSongs : allSongs || []} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
