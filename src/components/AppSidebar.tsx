'use client';

import { useState } from 'react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { playlists as initialPlaylists, songs } from '@/lib/data';
import { Home, Library, Plus, Music2, Heart } from 'lucide-react';
import Link from 'next/link';
import { LibraryDialog } from './LibraryDialog';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { SongList } from './SongList';
import { useLikedSongs } from '@/context/LikedSongsContext';
import { Checkbox } from './ui/checkbox';
import Image from 'next/image';
import { ScrollArea } from './ui/scroll-area';

export function AppSidebar() {
  const [isLibraryOpen, setLibraryOpen] = useState(false);
  const [isCreatePlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [isLikedSongsOpen, setLikedSongsOpen] = useState(false);
  const [selectedSongs, setSelectedSongs] = useState<Set<string>>(new Set());
  const [playlists, setPlaylists] = useState(initialPlaylists);
  const { toast } = useToast();
  const { likedSongs: likedSongIds } = useLikedSongs();

  const handleCreatePlaylist = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const playlistName = formData.get('playlistName') as string;
    const playlistDescription = formData.get('playlistDescription') as string;

    if (!playlistName) {
      toast({
        variant: 'destructive',
        title: 'Tên danh sách phát là bắt buộc',
        description: 'Vui lòng nhập tên cho danh sách phát của bạn.',
      });
      return;
    }

    const newPlaylist = {
      id: `pl-${Date.now()}`,
      name: playlistName,
      description: playlistDescription,
      ownerId: 'user-1',
      coverUrl: `https://picsum.photos/seed/${Date.now()}/300/300`,
      songs: Array.from(selectedSongs),
      color: '#7f8c8d',
      createdAt: new Date().toISOString(),
    };

    setPlaylists(prevPlaylists => [...prevPlaylists, newPlaylist]);
    
    toast({
      title: 'Đã tạo danh sách phát',
      description: `Danh sách phát "${playlistName}" đã được tạo thành công với ${selectedSongs.size} bài hát.`,
    });
    setCreatePlaylistOpen(false);
    setSelectedSongs(new Set());
  };
  
  const handleSongSelection = (songId: string) => {
    setSelectedSongs(prev => {
      const newSelection = new Set(prev);
      if (newSelection.has(songId)) {
        newSelection.delete(songId);
      } else {
        newSelection.add(songId);
      }
      return newSelection;
    });
  };

  const likedSongs = songs.filter(song => likedSongIds.has(song.id));

  return (
    <>
      <Sidebar variant="inset" collapsible="icon" side="left">
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2">
            <Music2 className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold group-data-[collapsible=icon]:hidden">
              HarmonyHub
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Trang chủ">
                <Link href="/">
                  <Home />
                  <span>Trang chủ</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Thư viện" onClick={() => setLibraryOpen(true)}>
                <Library />
                <span>Thư viện</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Bài hát đã thích" onClick={() => setLikedSongsOpen(true)}>
                <Heart />
                <span>Bài hát đã thích</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarSeparator />
          <SidebarGroup className="p-0">
            <SidebarGroupLabel className="flex items-center justify-between">
              Danh sách phát
              <button
                className="text-muted-foreground hover:text-foreground"
                onClick={() => setCreatePlaylistOpen(true)}
                aria-label="Tạo danh sách phát mới"
              >
                <Plus className="h-4 w-4" />
              </button>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="max-h-64 overflow-y-auto">
                {playlists.map((playlist) => (
                  <SidebarMenuItem key={playlist.id}>
                    <SidebarMenuButton asChild size="sm" tooltip={playlist.name}>
                      <Link href={`/playlist/${playlist.id}`}>
                        <span>{playlist.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          {/* Liked Songs moved up */}
        </SidebarFooter>
      </Sidebar>
      <LibraryDialog open={isLibraryOpen} onOpenChange={setLibraryOpen} />

      <Dialog open={isCreatePlaylistOpen} onOpenChange={setCreatePlaylistOpen}>
        <DialogContent className="sm:max-w-xl h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Tạo danh sách phát mới</DialogTitle>
            <DialogDescription>
              Đặt tên, mô tả và chọn bài hát cho danh sách phát của bạn.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreatePlaylist} className="flex flex-col flex-1 min-h-0">
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="playlistName">Tên</Label>
                <Input
                  id="playlistName"
                  name="playlistName"
                  placeholder="Danh sách phát tuyệt vời của tôi"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="playlistDescription">Mô tả</Label>
                <Textarea
                  id="playlistDescription"
                  name="playlistDescription"
                  placeholder="Mô tả ngắn gọn về danh sách phát này..."
                />
              </div>
            </div>

            <div className="flex flex-col flex-1 min-h-0">
              <Label className="mb-2">Chọn bài hát</Label>
              <ScrollArea className="flex-1 -mx-6 px-6 border-t border-b">
                <div className="py-2 space-y-2">
                  {songs.map(song => (
                    <div
                      key={song.id}
                      className="flex items-center gap-4 p-2 rounded-md hover:bg-muted"
                    >
                      <Checkbox
                        id={`song-${song.id}`}
                        checked={selectedSongs.has(song.id)}
                        onCheckedChange={() => handleSongSelection(song.id)}
                      />
                      <Image
                        src={song.coverUrl}
                        alt={song.title}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-md object-cover"
                        data-ai-hint="album cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium truncate">{song.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
            
            <DialogFooter className="mt-4">
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Hủy
                </Button>
              </DialogClose>
              <Button type="submit">Tạo danh sách phát</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isLikedSongsOpen} onOpenChange={setLikedSongsOpen}>
        <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Bài hát đã thích</DialogTitle>
            <DialogDescription>
              Nhấp vào trái tim để thích hoặc bỏ thích một bài hát.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-auto -mx-6 px-6">
            <SongList songs={likedSongs} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
