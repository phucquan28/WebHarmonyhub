import type { Artist, Playlist, Song, User } from './types';
import { collection, getDocs, doc, getDoc, query, where } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';

const now = new Date().toISOString();

// This file now contains functions to fetch data from Firestore instead of holding mock data.

export async function getSongs(db: Firestore): Promise<Song[]> {
  const songsCol = collection(db, 'songs');
  const songSnapshot = await getDocs(songsCol);
  const songList = songSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Song));
  return songList;
}

export async function getArtists(db: Firestore): Promise<Artist[]> {
    const artistsCol = collection(db, 'artists');
    const artistSnapshot = await getDocs(artistsCol);
    const artistList = artistSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artist));
    return artistList;
}

export async function getPlaylists(db: Firestore): Promise<Playlist[]> {
    const playlistsCol = collection(db, 'playlists');
    const playlistSnapshot = await getDocs(playlistsCol);
    const playlistList = playlistSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Playlist));
    return playlistList;
}

export async function getPlaylistById(db: Firestore, id: string): Promise<Playlist | undefined> {
  const q = query(collection(db, 'playlists'), where('id', '==', id));
  const querySnapshot = await getDocs(q);
  if (!querySnapshot.empty) {
    const docSnap = querySnapshot.docs[0];
    return { id: docSnap.id, ...docSnap.data() } as Playlist;
  }

  // Also check user-specific playlists if not found in root
  // This part is tricky without user context. Assuming a generic fetch.
  return undefined;
};

export async function getSongsByIds(db: Firestore, ids: string[]): Promise<Song[]> {
    if (!ids || ids.length === 0) {
        return [];
    }
    // Firestore 'in' query is limited to 30 items.
    // For larger arrays, you'd need to batch the requests.
    const songQuery = query(collection(db, 'songs'), where('__name__', 'in', ids.slice(0, 30)));
    const songSnapshot = await getDocs(songQuery);
    return songSnapshot.docs.map(snap => ({ id: snap.id, ...snap.data() } as Song));
};
