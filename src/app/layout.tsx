import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { PlayerProvider } from '@/context/PlayerContext';
import { Player } from '@/components/Player';
import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Header } from '@/components/Header';
import { LikedSongsProvider } from '@/context/LikedSongsContext';
import { ThemeProvider } from '@/components/ThemeProvider';
import { PlaylistProvider } from '@/context/PlaylistContext';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'HarmonyHub',
  description: 'A modern music streaming web app.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <LikedSongsProvider>
              <PlaylistProvider>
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
              </PlaylistProvider>
            </LikedSongsProvider>
          </FirebaseClientProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
