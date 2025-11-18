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
import { playlists, songs } from '@/lib/data';
import { Home, Search, Library, Plus, Music2 } from 'lucide-react';
import Link from 'next/link';
import { SearchDialog } from './SearchDialog';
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

export function AppSidebar() {
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isLibraryOpen, setLibraryOpen] = useState(false);
  const [isCreatePlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [isLikedSongsOpen, setLikedSongsOpen] = useState(false);
  const { toast } = useToast();

  const handleCreatePlaylist = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const playlistName = formData.get('playlistName');
    toast({
      title: 'Đã tạo danh sách phát',
      description: `Danh sách phát "${playlistName}" đã được tạo thành công.`,
    });
    setCreatePlaylistOpen(false);
  };
  
  const likedSongs = songs.slice(0, 5); // Placeholder for actual liked songs

  return (
    <>
      <Sidebar variant="inset" collapsible="icon" side="left">
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2">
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
                <Link href="/dashboard">
                  <Home />
                  <span>Trang chủ</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Tìm kiếm" onClick={() => setSearchOpen(true)}>
                <Search />
                <span>Tìm kiếm</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Thư viện" onClick={() => setLibraryOpen(true)}>
                <Library />
                <span>Thư viện</span>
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
                      <Link href={`/dashboard/playlist/${playlist.id}`}>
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
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="sm" tooltip="Bài hát đã thích" onClick={() => setLikedSongsOpen(true)}>
                <div className="h-5 w-5 rounded-sm bg-gradient-to-br from-indigo-500 to-purple-500" />
                <span>Bài hát đã thích</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SearchDialog open={isSearchOpen} onOpenChange={setSearchOpen} />
      <LibraryDialog open={isLibraryOpen} onOpenChange={setLibraryOpen} />

      <Dialog open={isCreatePlaylistOpen} onOpenChange={setCreatePlaylistOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Tạo danh sách phát mới</DialogTitle>
            <DialogDescription>
              Đặt tên và mô tả cho danh sách phát của bạn.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreatePlaylist}>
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
            <DialogFooter>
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
              Bộ sưu tập các bài hát bạn yêu thích.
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
