import { PlayerProvider } from '@/context/PlayerContext';
import { Player } from '@/components/Player';
import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Header } from '@/components/Header';
import { Toaster } from '@/components/ui/toaster';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PlayerProvider>
      <SidebarProvider>
        <div className="flex h-screen w-full">
          <AppSidebar />
          <div className="flex flex-1 flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto pb-24">
              <SidebarInset>{children}</SidebarInset>
            </main>
          </div>
        </div>
        <Player />
      </SidebarProvider>
    </PlayerProvider>
  );
}
