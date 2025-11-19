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
  SidebarMenuAction,
} from '@/components/ui/sidebar';
import { songs } from '@/lib/data';
import { Home, Library, Plus, Music2, Heart, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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
import { usePlaylist } from '@/context/PlaylistContext';
import type { Playlist } from '@/lib/types';
import { useRouter } from 'next/navigation';

export function AppSidebar() {
  const [isLibraryOpen, setLibraryOpen] = useState(false);
  const [isCreatePlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [isEditPlaylistOpen, setEditPlaylistOpen] = useState(false);
  const [playlistToEdit, setPlaylistToEdit] = useState<Playlist | null>(null);
  const [isLikedSongsOpen, setLikedSongsOpen] = useState(false);
  const [selectedSongs, setSelectedSongs] = useState<Set<string>>(new Set());
  const { playlists, addPlaylist, updatePlaylist, deletePlaylist } = usePlaylist();
  const { toast } = useToast();
  const { likedSongs: likedSongIds } = useLikedSongs();
  const router = useRouter();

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

    const newPlaylist: Playlist = {
      id: `pl-${playlistName.toLowerCase().replace(/\s+/g, '-')}-${Math.random().toString(36).substring(2, 7)}`,
      name: playlistName,
      description: playlistDescription,
      ownerId: 'user-1',
      coverUrl: `https://picsum.photos/seed/${Date.now()}/300/300`,
      songs: Array.from(selectedSongs),
      color: '#7f8c8d',
      createdAt: new Date().toISOString(),
    };

    addPlaylist(newPlaylist);
    
    toast({
      title: 'Đã tạo danh sách phát',
      description: `Danh sách phát "${playlistName}" đã được tạo thành công với ${selectedSongs.size} bài hát.`,
    });
    setCreatePlaylistOpen(false);
    setSelectedSongs(new Set());
  };

  const handleEditPlaylist = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!playlistToEdit) return;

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

    const updatedPlaylist: Playlist = {
      ...playlistToEdit,
      name: playlistName,
      description: playlistDescription,
      songs: Array.from(selectedSongs),
    };

    updatePlaylist(playlistToEdit.id, updatedPlaylist);
    
    toast({
      title: 'Đã cập nhật danh sách phát',
      description: `Danh sách phát "${playlistName}" đã được cập nhật.`,
    });
    setEditPlaylistOpen(false);
    setPlaylistToEdit(null);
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

  const openEditDialog = (playlist: Playlist) => {
    setPlaylistToEdit(playlist);
    setSelectedSongs(new Set(playlist.songs));
    setEditPlaylistOpen(true);
  };
  
  const handleDeletePlaylist = (playlistId: string) => {
    deletePlaylist(playlistId);
    toast({
      title: 'Đã xóa danh sách phát',
      description: 'Danh sách phát đã được xóa khỏi thư viện của bạn.',
    });
    router.push('/');
  };

  const likedSongs = songs.filter(song => likedSongIds.has(song.id));
  const userPlaylists = playlists.filter(p => p.ownerId === 'user-1');
  const systemPlaylists = playlists.filter(p => p.ownerId !== 'user-1');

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
              Danh sách phát của bạn
              <button
                className="text-muted-foreground hover:text-foreground"
                onClick={() => {
                  setSelectedSongs(new Set());
                  setCreatePlaylistOpen(true);
                }}
                aria-label="Tạo danh sách phát mới"
              >
                <Plus className="h-4 w-4" />
              </button>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="max-h-64 overflow-y-auto">
                {userPlaylists.map((playlist) => (
                   <SidebarMenuItem key={playlist.id}>
                    <SidebarMenuButton asChild size="sm" tooltip={playlist.name}>
                      <Link href={`/playlist/${playlist.id}`}>
                        <span>{playlist.name}</span>
                      </Link>
                    </SidebarMenuButton>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <SidebarMenuAction showOnHover>
                          <MoreHorizontal />
                        </SidebarMenuAction>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-40" align="start">
                        <DropdownMenuItem onSelect={() => openEditDialog(playlist)}>
                          <Edit className="mr-2 h-4 w-4" />
                          <span>Sửa</span>
                        </DropdownMenuItem>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                               <Trash2 className="mr-2 h-4 w-4" />
                               <span>Xóa</span>
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Bạn có chắc không?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Hành động này không thể được hoàn tác. Thao tác này sẽ xóa vĩnh viễn danh sách phát của bạn.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Hủy</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeletePlaylist(playlist.id)}>
                                Xóa
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup className="p-0">
            <SidebarGroupLabel>Danh sách phát hệ thống</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="max-h-64 overflow-y-auto">
                {systemPlaylists.map((playlist) => (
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
          {/* Footer content if any */}
        </SidebarFooter>
      </Sidebar>
      <LibraryDialog open={isLibraryOpen} onOpenChange={setLibraryOpen} />

      {/* Create Playlist Dialog */}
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
                <Label htmlFor="create-playlistName">Tên</Label>
                <Input
                  id="create-playlistName"
                  name="playlistName"
                  placeholder="Danh sách phát tuyệt vời của tôi"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="create-playlistDescription">Mô tả</Label>
                <Textarea
                  id="create-playlistDescription"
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
                    <label
                      key={song.id}
                      htmlFor={`create-song-${song.id}`}
                      className="flex items-center gap-4 p-2 rounded-md hover:bg-muted cursor-pointer"
                    >
                      <Checkbox
                        id={`create-song-${song.id}`}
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
                    </label>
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
      
      {/* Edit Playlist Dialog */}
      <Dialog open={isEditPlaylistOpen} onOpenChange={setEditPlaylistOpen}>
        <DialogContent className="sm:max-w-xl h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Sửa danh sách phát</DialogTitle>
            <DialogDescription>
              Cập nhật tên, mô tả và bài hát cho danh sách phát của bạn.
            </DialogDescription>
          </DialogHeader>
          {playlistToEdit && (
            <form onSubmit={handleEditPlaylist} className="flex flex-col flex-1 min-h-0">
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-playlistName">Tên</Label>
                  <Input
                    id="edit-playlistName"
                    name="playlistName"
                    defaultValue={playlistToEdit.name}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-playlistDescription">Mô tả</Label>
                  <Textarea
                    id="edit-playlistDescription"
                    name="playlistDescription"
                    defaultValue={playlistToEdit.description}
                    placeholder="Mô tả ngắn gọn về danh sách phát này..."
                  />
                </div>
              </div>

              <div className="flex flex-col flex-1 min-h-0">
                <Label className="mb-2">Chọn bài hát</Label>
                <ScrollArea className="flex-1 -mx-6 px-6 border-t border-b">
                  <div className="py-2 space-y-2">
                    {songs.map(song => (
                      <label
                        key={song.id}
                        htmlFor={`edit-song-${song.id}`}
                        className="flex items-center gap-4 p-2 rounded-md hover:bg-muted cursor-pointer"
                      >
                        <Checkbox
                          id={`edit-song-${song.id}`}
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
                      </label>
                    ))}
                  </div>
                </ScrollArea>
              </div>
              
              <DialogFooter className="mt-4">
                <DialogClose asChild>
                  <Button type="button" variant="secondary" onClick={() => setEditPlaylistOpen(false)}>
                    Hủy
                  </Button>
                </DialogClose>
                <Button type="submit">Lưu thay đổi</Button>
              </DialogFooter>
            </form>
          )}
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
