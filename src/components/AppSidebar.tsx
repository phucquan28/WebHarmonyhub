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
import { playlists } from '@/lib/data';
import { Home, Search, Library, Plus, Music2 } from 'lucide-react';
import Link from 'next/link';
import { SearchDialog } from './SearchDialog';
import { LibraryDialog } from './LibraryDialog';

export function AppSidebar() {
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isLibraryOpen, setLibraryOpen] = useState(false);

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
              <button className="text-muted-foreground hover:text-foreground">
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
              <SidebarMenuButton size="sm" tooltip="Bài hát đã thích">
                <div className="h-5 w-5 rounded-sm bg-gradient-to-br from-indigo-500 to-purple-500" />
                <span>Bài hát đã thích</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SearchDialog open={isSearchOpen} onOpenChange={setSearchOpen} />
      <LibraryDialog open={isLibraryOpen} onOpenChange={setLibraryOpen} />
    </>
  );
}
