import type { Artist, Playlist, Song, User } from './types';

const now = new Date().toISOString();

export const artists: Artist[] = [
  { id: 'artist-1', name: 'Cosmic Echoes', photoUrl: 'https://picsum.photos/seed/101/100/100', bio: 'Pioneers of ambient electronic music.', popularSongs: ['song-1', 'song-2', 'song-7', 'song-10'], createdAt: now },
  { id: 'artist-2', name: 'Midnight Bloom', photoUrl: 'https://picsum.photos/seed/102/100/100', bio: 'Soothing lo-fi beats for late night studies.', popularSongs: ['song-3', 'song-4', 'song-8'], createdAt: now },
  { id: 'artist-3', name: 'Nova', photoUrl: 'https://picsum.photos/seed/103/100/100', bio: 'Energetic pop artist with a futuristic sound.', popularSongs: ['song-5', 'song-6', 'song-9'], createdAt: now },
  { id: 'artist-4', name: 'Diamond Drive', photoUrl: 'https://picsum.photos/seed/104/100/100', bio: 'High-octane rock anthems.', popularSongs: ['song-11', 'song-12'], createdAt: now },
];

export const songs: Song[] = [
  { id: 'song-1', title: 'Starlight Drift', artist: 'Cosmic Echoes', album: 'Galactic Tides', genre: 'Ambient', duration: 245, coverUrl: 'https://picsum.photos/seed/1/300/300', audioUrl: '/audio/sample-1.mp3', plays: 123456, createdAt: now },
  { id: 'song-2', title: 'Nebula Dreams', artist: 'Cosmic Echoes', album: 'Galactic Tides', genre: 'Ambient', duration: 302, coverUrl: 'https://picsum.photos/seed/1/300/300', audioUrl: '/audio/sample-2.mp3', plays: 98765, createdAt: now },
  { id: 'song-3', title: 'Rainy Night in Tokyo', artist: 'Midnight Bloom', album: 'City Whispers', genre: 'Lo-fi', duration: 180, coverUrl: 'https://picsum.photos/seed/2/300/300', audioUrl: '/audio/sample-3.mp3', plays: 234567, createdAt: now },
  { id: 'song-4', title: 'Coffee Shop Murmurs', artist: 'Midnight Bloom', album: 'City Whispers', genre: 'Lo-fi', duration: 210, coverUrl: 'https://picsum.photos/seed/2/300/300', audioUrl: '/audio/sample-1.mp3', plays: 189432, createdAt: now },
  { id: 'song-5', title: 'Future Funk', artist: 'Nova', album: 'Cybernetic', genre: 'Pop', duration: 195, coverUrl: 'https://picsum.photos/seed/3/300/300', audioUrl: '/audio/sample-2.mp3', plays: 345678, createdAt: now },
  { id: 'song-6', title: 'Chrome Heart', artist: 'Nova', album: 'Cybernetic', genre: 'Pop', duration: 220, coverUrl: 'https://picsum.photos/seed/3/300/300', audioUrl: '/audio/sample-3.mp3', plays: 298765, createdAt: now },
  { id: 'song-7', title: 'Ocean Breath', artist: 'Cosmic Echoes', album: 'Deep Blue', genre: 'Ambient', duration: 450, coverUrl: 'https://picsum.photos/seed/7/300/300', audioUrl: '/audio/sample-1.mp3', plays: 88765, createdAt: now },
  { id: 'song-8', title: 'Sunrise Over Sleeping City', artist: 'Midnight Bloom', album: 'Daybreak', genre: 'Lo-fi', duration: 190, coverUrl: 'https://picsum.photos/seed/4/300/300', audioUrl: '/audio/sample-2.mp3', plays: 450123, createdAt: now },
  { id: 'song-9', title: 'Retro Drive', artist: 'Nova', album: '80s Flashback', genre: 'Synthwave', duration: 260, coverUrl: 'https://picsum.photos/seed/5/300/300', audioUrl: '/audio/sample-3.mp3', plays: 310987, createdAt: now },
  { id: 'song-10', title: 'Forest Spirits', artist: 'Cosmic Echoes', album: 'Whispering Woods', genre: 'Ambient', duration: 320, coverUrl: 'https://picsum.photos/seed/8/300/300', audioUrl: '/audio/sample-1.mp3', plays: 150234, createdAt: now },
  { id: 'song-11', title: 'Rebel Yell', artist: 'Diamond Drive', album: 'Hardwired', genre: 'Rock', duration: 235, coverUrl: 'https://picsum.photos/seed/11/300/300', audioUrl: '/audio/sample-2.mp3', plays: 501234, createdAt: now },
  { id: 'song-12', title: 'Highway Freedom', artist: 'Diamond Drive', album: 'Hardwired', genre: 'Rock', duration: 280, coverUrl: 'https://picsum.photos/seed/11/300/300', audioUrl: '/audio/sample-3.mp3', plays: 480987, createdAt: now },
  { id: 'song-13', title: 'Lunar Phases', artist: 'Cosmic Echoes', album: 'Deep Blue', genre: 'Ambient', duration: 310, coverUrl: 'https://picsum.photos/seed/7/300/300', audioUrl: '/audio/sample-1.mp3', plays: 70123, createdAt: now },
  { id: 'song-14', title: 'Neon Sunset', artist: 'Nova', album: '80s Flashback', genre: 'Synthwave', duration: 240, coverUrl: 'https://picsum.photos/seed/5/300/300', audioUrl: '/audio/sample-2.mp3', plays: 280456, createdAt: now },
];

export const playlists: Playlist[] = [
  { id: 'pl-1', name: 'Galactic Tides', description: 'Journey through space and time.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/1/300/300', songs: ['song-1', 'song-2'], color: '#2c3e50', createdAt: now },
  { id: 'pl-2', name: 'City Whispers', description: 'Lo-fi beats for rainy days.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/2/300/300', songs: ['song-3', 'song-4', 'song-8'], color: '#8e44ad', createdAt: now },
  { id: 'pl-3', name: 'Cybernetic', description: 'The sound of the future.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/3/300/300', songs: ['song-5', 'song-6', 'song-9', 'song-14'], color: '#d35400', createdAt: now },
  { id: 'pl-4', name: 'Ambient Focus', description: 'Music to help you concentrate.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/7/300/300', songs: ['song-1', 'song-2', 'song-7', 'song-10', 'song-13'], color: '#16a085', createdAt: now },
  { id: 'pl-5', name: 'Trending Now', description: 'The hottest tracks right now.', ownerId: 'system', coverUrl: 'https://picsum.photos/seed/6/300/300', songs: ['song-11', 'song-8', 'song-5', 'song-12'], color: '#c0392b', createdAt: now },
  { id: 'pl-6', name: 'Synthwave Dreams', description: '80s inspired synthwave classics.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/5/300/300', songs: ['song-9', 'song-14'], color: '#f39c12', createdAt: now },
  { id: 'pl-7', name: 'Rock Anthems', description: 'For when you need to turn it up to 11.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/11/300/300', songs: ['song-11', 'song-12'], color: '#e74c3c', createdAt: now },
  { id: 'pl-8', name: 'Late Night Lo-fi', description: 'Chill beats to relax and study to.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/4/300/300', songs: ['song-3', 'song-4', 'song-8'], color: '#34495e', createdAt: now },
];

export const user: User = {
  id: 'user-1',
  displayName: 'Alex',
  email: 'alex@example.com',
  avatarUrl: 'https://picsum.photos/seed/999/40/40',
  favorites: ['song-5', 'song-11'],
  createdAt: now
};

export const getPlaylistById = (id: string) => playlists.find(p => p.id === id);
export const getSongsByIds = (ids: string[]) => songs.filter(s => ids.includes(s.id));
