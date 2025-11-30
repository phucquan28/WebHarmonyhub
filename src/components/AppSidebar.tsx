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
import { Home, Library, Plus, Music2, Heart, MoreHorizontal, Edit, Trash2, Loader2, LogIn, Sparkles } from 'lucide-react';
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
import type { Playlist, Song } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, limit, doc } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { Skeleton } from './ui/skeleton';
import { AuthDialog } from './AuthDialog';
import { generatePlaylistDescription } from '@/ai/flows/generate-playlist-description';

export function AppSidebar() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  
  const [isLibraryOpen, setLibraryOpen] = useState(false);
  const [isCreatePlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [isEditPlaylistOpen, setEditPlaylistOpen] = useState(false);
  const [playlistToEdit, setPlaylistToEdit] = useState<Playlist | null>(null);
  const [isLikedSongsOpen, setLikedSongsOpen] = useState(false);
  const [selectedSongs, setSelectedSongs] = useState<Set<string>>(new Set());
  const [isAuthDialogOpen, setAuthDialogOpen] = useState(false);
  
  const [createPlaylistName, setCreatePlaylistName] = useState('');
  const [createPlaylistDescription, setCreatePlaylistDescription] = useState('');
  const [editPlaylistName, setEditPlaylistName] = useState('');
  const [editPlaylistDescription, setEditPlaylistDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const { toast } = useToast();
  
  const { likedSongs: likedSongIds, songs: likedSongs, isLoading: likedSongsLoading } = useLikedSongs();

  // Fetch all songs for playlist creation/editing - only if user is logged in
  const allSongsQuery = useMemoFirebase(() => collection(firestore, 'songs'), [firestore]);
  const { data: allSongs, isLoading: allSongsLoading } = useCollection<Song>(allSongsQuery);

  // Fetch user-owned playlists
  const userPlaylistsQuery = useMemoFirebase(() => 
    user && !user.isAnonymous ? query(collection(firestore, 'users', user.uid, 'playlists'), orderBy('createdAt', 'desc')) : null,
    [user, firestore]
  );
  const { data: userPlaylists, isLoading: userPlaylistsLoading } = useCollection<Playlist>(userPlaylistsQuery);

  // Fetch system playlists
  const systemPlaylistsQuery = useMemoFirebase(() => 
    query(collection(firestore, 'playlists'), where('ownerId', '==', 'system'), limit(10)),
    [firestore]
  );
  const { data: systemPlaylists, isLoading: systemPlaylistsLoading } = useCollection<Playlist>(systemPlaylistsQuery);

  const handleGenerateDescription = async (playlistName: string, setDescription: (desc: string) => void) => {
    if (!playlistName) {
      toast({
        variant: 'destructive',
        title: 'Tên danh sách phát trống',
        description: 'Vui lòng nhập tên danh sách phát trước khi tạo mô tả.',
      });
      return;
    }
    setIsGenerating(true);
    try {
      const result = await generatePlaylistDescription({ playlistName });
      setDescription(result.description);
    } catch (error) {
      console.error("Failed to generate description:", error);
      toast({
        variant: 'destructive',
        title: 'Lỗi tạo mô tả',
        description: 'Không thể tạo mô tả bằng AI lúc này.',
      });
    } finally {
      setIsGenerating(false);
    }
  };


  const handleCreatePlaylist = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user || user.isAnonymous) {
        setAuthDialogOpen(true);
        return;
    };

    if (!createPlaylistName) {
      toast({
        variant: 'destructive',
        title: 'Tên danh sách phát là bắt buộc',
        description: 'Vui lòng nhập tên cho danh sách phát của bạn.',
      });
      return;
    }
    
    const newPlaylistData = {
      name: createPlaylistName,
      description: createPlaylistDescription,
      ownerId: user.uid,
      coverUrl: `https://picsum.photos/seed/${createPlaylistName.replace(/\s+/g, '-')}-${Date.now()}/300/300`,
      songs: Array.from(selectedSongs),
      color: '#7f8c8d',
      createdAt: new Date().toISOString(),
    };

    addDocumentNonBlocking(collection(firestore, 'users', user.uid, 'playlists'), newPlaylistData);
    
    toast({
      title: 'Đã tạo danh sách phát',
      description: `Danh sách phát "${createPlaylistName}" đã được tạo thành công với ${selectedSongs.size} bài hát.`,
    });
    setCreatePlaylistOpen(false);
    setSelectedSongs(new Set());
    setCreatePlaylistName('');
    setCreatePlaylistDescription('');
  };

  const handleEditPlaylist = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!playlistToEdit || !user || user.isAnonymous) return;

    if (!editPlaylistName) {
      toast({
        variant: 'destructive',
        title: 'Tên danh sách phát là bắt buộc',
        description: 'Vui lòng nhập tên cho danh sách phát của bạn.',
      });
      return;
    }

    const updatedPlaylistData = {
      name: editPlaylistName,
      description: editPlaylistDescription,
      songs: Array.from(selectedSongs),
    };
    
    const playlistRef = doc(firestore, 'users', user.uid, 'playlists', playlistToEdit.id);
    updateDocumentNonBlocking(playlistRef, updatedPlaylistData);
    
    toast({
      title: 'Đã cập nhật danh sách phát',
      description: `Danh sách phát "${editPlaylistName}" đã được cập nhật.`,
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
    setEditPlaylistName(playlist.name);
    setEditPlaylistDescription(playlist.description);
    setSelectedSongs(new Set(playlist.songs));
    setEditPlaylistOpen(true);
  };
  
  const handleDeletePlaylist = (playlist: Playlist) => {
    if(!user || user.isAnonymous) return;
    const playlistRef = doc(firestore, 'users', user.uid, 'playlists', playlist.id);
    deleteDocumentNonBlocking(playlistRef);
    toast({
      title: 'Đã xóa danh sách phát',
      description: 'Danh sách phát đã được xóa khỏi thư viện của bạn.',
    });
    router.push('/');
  };

  const handleAuthSuccess = () => {
    setAuthDialogOpen(false);
    toast({ title: 'Đăng nhập thành công!' });
    router.refresh();
  };
  
  const renderPlaylistItems = (playlists: Playlist[] | null, isLoading: boolean, isUserPlaylist: boolean) => {
    if (isLoading) {
      return Array.from({ length: 3 }).map((_, i) => (
        <SidebarMenuItem key={`skl-pl-${i}`}>
          <Skeleton className="h-7 w-full" />
        </SidebarMenuItem>
      ));
    }
    if (!playlists) return null;

    return playlists.map((playlist) => (
      <SidebarMenuItem key={playlist.id}>
        <SidebarMenuButton asChild size="sm" tooltip={playlist.name}>
          <Link href={`/playlist/${playlist.ownerId}/${playlist.id}`}>
            <span>{playlist.name}</span>
          </Link>
        </SidebarMenuButton>
        {isUserPlaylist && (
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
                    <AlertDialogAction onClick={() => handleDeletePlaylist(playlist)}>
                      Xóa
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </SidebarMenuItem>
    ));
  };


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
              <SidebarMenuButton tooltip="Thư viện" onClick={() => {
                  if (!user || user.isAnonymous) { setAuthDialogOpen(true); return; }
                  setLibraryOpen(true);
                }}>
                <Library />
                <span>Thư viện</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Bài hát đã thích" onClick={() => {
                  if (!user || user.isAnonymous) { setAuthDialogOpen(true); return; }
                  setLikedSongsOpen(true)
                }}>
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
                className="text-muted-foreground hover:text-foreground disabled:opacity-50"
                onClick={() => {
                  if (!user || user.isAnonymous) { setAuthDialogOpen(true); return; }
                  setSelectedSongs(new Set());
                  setCreatePlaylistOpen(true);
                }}
                aria-label="Tạo danh sách phát mới"
                disabled={isUserLoading}
              >
                <Plus className="h-4 w-4" />
              </button>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="max-h-64 overflow-y-auto">
                {isUserLoading ? (
                    Array.from({ length: 3 }).map((_, i) => <SidebarMenuItem key={`skl-upl-${i}`}><Skeleton className="h-7 w-full" /></SidebarMenuItem>)
                ) : user && !user.isAnonymous ? (
                    renderPlaylistItems(userPlaylists, userPlaylistsLoading, true)
                ) : (
                    <SidebarMenuItem>
                        <SidebarMenuButton size="sm" className="h-auto text-wrap" onClick={() => setAuthDialogOpen(true)}>
                            <div className="flex items-center gap-2">
                                <LogIn className="h-4 w-4 shrink-0"/>
                                <span>Đăng nhập để tạo playlist</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup className="p-0">
            <SidebarGroupLabel>Danh sách phát hệ thống</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="max-h-64 overflow-y-auto">
                {renderPlaylistItems(systemPlaylists, systemPlaylistsLoading, false)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          {/* Footer content if any */}
        </SidebarFooter>
      </Sidebar>
      
      <AuthDialog open={isAuthDialogOpen} onOpenChange={setAuthDialogOpen} onAuthSuccess={handleAuthSuccess} />
      {user && <LibraryDialog open={isLibraryOpen} onOpenChange={setLibraryOpen} />}

      {/* Create Playlist Dialog */}
      <Dialog open={isCreatePlaylistOpen} onOpenChange={(isOpen) => {
        if (!isOpen) {
          setCreatePlaylistName('');
          setCreatePlaylistDescription('');
        }
        setCreatePlaylistOpen(isOpen);
      }}>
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
                  value={createPlaylistName}
                  onChange={(e) => setCreatePlaylistName(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="create-playlistDescription">Mô tả</Label>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleGenerateDescription(createPlaylistName, setCreatePlaylistDescription)}
                    disabled={isGenerating}
                  >
                    {isGenerating ? <Loader2 className="h-4 w-4 animate-spin mr-2"/> : <Sparkles className="h-4 w-4 mr-2" />}
                    Tạo bằng AI
                  </Button>
                </div>
                <Textarea
                  id="create-playlistDescription"
                  name="playlistDescription"
                  placeholder="Mô tả ngắn gọn về danh sách phát này..."
                  value={createPlaylistDescription}
                  onChange={(e) => setCreatePlaylistDescription(e.target.value)}
                />
              </div>
            </div>

            <div className="flex flex-col flex-1 min-h-0">
              <Label className="mb-2">Chọn bài hát</Label>
              <ScrollArea className="flex-1 -mx-6 px-6 border-t border-b">
                {allSongsLoading ? (
                  <div className="py-2 space-y-2">
                    {Array.from({length: 10}).map((_, i) => <Skeleton key={i} className="h-12 w-full"/>)}
                  </div>
                ) : (
                  <div className="py-2 space-y-2">
                    {allSongs?.map(song => (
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
                )}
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
      <Dialog open={isEditPlaylistOpen} onOpenChange={(isOpen) => {
        if (!isOpen) setPlaylistToEdit(null);
        setEditPlaylistOpen(isOpen);
      }}>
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
                    value={editPlaylistName}
                    onChange={(e) => setEditPlaylistName(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="edit-playlistDescription">Mô tả</Label>
                     <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleGenerateDescription(editPlaylistName, setEditPlaylistDescription)}
                        disabled={isGenerating}
                      >
                        {isGenerating ? <Loader2 className="h-4 w-4 animate-spin mr-2"/> : <Sparkles className="h-4 w-4 mr-2" />}
                        Tạo bằng AI
                      </Button>
                  </div>
                  <Textarea
                    id="edit-playlistDescription"
                    name="playlistDescription"
                    value={editPlaylistDescription}
                    onChange={(e) => setEditPlaylistDescription(e.target.value)}
                    placeholder="Mô tả ngắn gọn về danh sách phát này..."
                  />
                </div>
              </div>

              <div className="flex flex-col flex-1 min-h-0">
                <Label className="mb-2">Chọn bài hát</Label>
                <ScrollArea className="flex-1 -mx-6 px-6 border-t border-b">
                {allSongsLoading ? (
                  <div className="py-2 space-y-2">
                    {Array.from({length: 10}).map((_, i) => <Skeleton key={i} className="h-12 w-full"/>)}
                  </div>
                ) : (
                  <div className="py-2 space-y-2">
                    {allSongs?.map(song => (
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
                  )}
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
      
      {user && <Dialog open={isLikedSongsOpen} onOpenChange={setLikedSongsOpen}>
        <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Bài hát đã thích</DialogTitle>
            <DialogDescription>
              Nhấp vào trái tim để thích hoặc bỏ thích một bài hát.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-auto -mx-6 px-6">
            {likedSongsLoading ? <Skeleton className="h-full w-full" /> : <SongList songs={likedSongs} />}
          </div>
        </DialogContent>
      </Dialog>}
    </>
  );
}

    