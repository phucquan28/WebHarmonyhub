'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { songs } from '@/lib/data';
import { SongList } from './SongList';

type SearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const recentSearches = ['Synthwave', 'Lo-fi beats', 'Rock anthems'];
  const searchResults = songs.slice(0, 5);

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
          <Input placeholder="Bạn muốn nghe gì?" className="pl-10" />
        </div>
        <div className="flex-1 overflow-auto -mx-6 px-6">
          <h4 className="text-sm font-medium text-muted-foreground mb-2">
            Tìm kiếm gần đây
          </h4>
          <div className="flex flex-wrap gap-2 mb-4">
            {recentSearches.map((term) => (
              <button
                key={term}
                className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full hover:bg-secondary/80"
              >
                {term}
              </button>
            ))}
          </div>
          <h4 className="text-sm font-medium text-muted-foreground mb-2">
            Kết quả hàng đầu
          </h4>
          <SongList songs={searchResults} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
