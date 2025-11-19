import type { Artist, Playlist, Song, User } from './types';

const now = new Date().toISOString();

export const artists: Artist[] = [
  { id: 'artist-1', name: 'Tiếng Vọng Vũ Trụ', photoUrl: 'https://picsum.photos/seed/101/100/100', bio: 'Những người tiên phong của âm nhạc điện tử ambient.', popularSongs: ['song-1', 'song-2', 'song-7', 'song-10'], createdAt: now },
  { id: 'artist-2', name: 'Đóa Hoa Nửa Đêm', photoUrl: 'https://picsum.photos/seed/102/100/100', bio: 'Những giai điệu lo-fi nhẹ nhàng cho những đêm học khuya.', popularSongs: ['song-3', 'song-4', 'song-8'], createdAt: now },
  { id: 'artist-3', name: 'Nova', photoUrl: 'https://picsum.photos/seed/103/100/100', bio: 'Nghệ sĩ pop năng động với âm thanh tương lai.', popularSongs: ['song-5', 'song-6', 'song-9'], createdAt: now },
  { id: 'artist-4', name: 'Diamond Drive', photoUrl: 'https://picsum.photos/seed/104/100/100', bio: 'Những bản rock anthem mạnh mẽ.', popularSongs: ['song-11', 'song-12'], createdAt: now },
];

export const songs: Song[] = [
  { id: 'song-1', title: 'Lướt Trong Ánh Sao', artist: 'Tiếng Vọng Vũ Trụ', album: 'Thủy Triều Thiên Hà', genre: 'Ambient', duration: 245, coverUrl: 'https://picsum.photos/seed/1/300/300', audioUrl: '/audio/sample-1.mp3', plays: 123456, createdAt: now },
  { id: 'song-2', title: 'Giấc Mơ Tinh Vân', artist: 'Tiếng Vọng Vũ Trụ', album: 'Thủy Triều Thiên Hà', genre: 'Ambient', duration: 302, coverUrl: 'https://picsum.photos/seed/1/300/300', audioUrl: '/audio/sample-2.mp3', plays: 98765, createdAt: now },
  { id: 'song-3', title: 'Đêm Mưa ở Tokyo', artist: 'Đóa Hoa Nửa Đêm', album: 'Lời Thì Thầm Thành Phố', genre: 'Lo-fi', duration: 180, coverUrl: 'https://picsum.photos/seed/2/300/300', audioUrl: '/audio/sample-3.mp3', plays: 234567, createdAt: now },
  { id: 'song-4', title: 'Tiếng Thì Thầm Quán Cà Phê', artist: 'Đóa Hoa Nửa Đêm', album: 'Lời Thì Thầm Thành Phố', genre: 'Lo-fi', duration: 210, coverUrl: 'https://picsum.photos/seed/2/300/300', audioUrl: '/audio/sample-1.mp3', plays: 189432, createdAt: now },
  { id: 'song-5', title: 'Future Funk', artist: 'Nova', album: 'Điện Tử', genre: 'Pop', duration: 195, coverUrl: 'https://picsum.photos/seed/3/300/300', audioUrl: '/audio/sample-2.mp3', plays: 345678, createdAt: now },
  { id: 'song-6', title: 'Trái Tim Sắt', artist: 'Nova', album: 'Điện Tử', genre: 'Pop', duration: 220, coverUrl: 'https://picsum.photos/seed/3/300/300', audioUrl: '/audio/sample-3.mp3', plays: 298765, createdAt: now },
  { id: 'song-7', title: 'Hơi Thở Đại Dương', artist: 'Tiếng Vọng Vũ Trụ', album: 'Biển Xanh Sâu Thẳm', genre: 'Ambient', duration: 450, coverUrl: 'https://picsum.photos/seed/7/300/300', audioUrl: '/audio/sample-1.mp3', plays: 88765, createdAt: now },
  { id: 'song-8', title: 'Bình Minh Trên Thành Phố Ngủ Yên', artist: 'Đóa Hoa Nửa Đêm', album: 'Rạng Đông', genre: 'Lo-fi', duration: 190, coverUrl: 'https://picsum.photos/seed/4/300/300', audioUrl: '/audio/sample-2.mp3', plays: 450123, createdAt: now },
  { id: 'song-9', title: 'Lái Xe Cổ Điển', artist: 'Nova', album: 'Hồi Ức Thập Niên 80', genre: 'Synthwave', duration: 260, coverUrl: 'https://picsum.photos/seed/5/300/300', audioUrl: '/audio/sample-3.mp3', plays: 310987, createdAt: now },
  { id: 'song-10', title: 'Linh Hồn Rừng Xanh', artist: 'Tiếng Vọng Vũ Trụ', album: 'Rừng Xanh Thì Thầm', genre: 'Ambient', duration: 320, coverUrl: 'https://picsum.photos/seed/8/300/300', audioUrl: '/audio/sample-1.mp3', plays: 150234, createdAt: now },
  { id: 'song-11', title: 'Tiếng Hét Nổi Loạn', artist: 'Diamond Drive', album: 'Hardwired', genre: 'Rock', duration: 235, coverUrl: 'https://picsum.photos/seed/11/300/300', audioUrl: '/audio/sample-2.mp3', plays: 501234, createdAt: now },
  { id: 'song-12', title: 'Tự Do Trên Xa Lộ', artist: 'Diamond Drive', album: 'Hardwired', genre: 'Rock', duration: 280, coverUrl: 'https://picsum.photos/seed/11/300/300', audioUrl: '/audio/sample-3.mp3', plays: 480987, createdAt: now },
  { id: 'song-13', title: 'Chu Kỳ Mặt Trăng', artist: 'Tiếng Vọng Vũ Trụ', album: 'Biển Xanh Sâu Thẳm', genre: 'Ambient', duration: 310, coverUrl: 'https://picsum.photos/seed/7/300/300', audioUrl: '/audio/sample-1.mp3', plays: 70123, createdAt: now },
  { id: 'song-14', title: 'Hoàng Hôn Neon', artist: 'Nova', album: 'Hồi Ức Thập Niên 80', genre: 'Synthwave', duration: 240, coverUrl: 'https://picsum.photos/seed/5/300/300', audioUrl: '/audio/sample-2.mp3', plays: 280456, createdAt: now },
  { id: 'song-15', title: 'Echoes in the Void', artist: 'Cosmic Echoes', album: 'Celestial Tides', genre: 'Ambient', duration: 350, coverUrl: 'https://picsum.photos/seed/15/300/300', audioUrl: '/audio/sample-3.mp3', plays: 65432, createdAt: now },
  { id: 'song-16', title: 'Sakura Dreams', artist: 'Midnight Blossom', album: 'Urban Whispers', genre: 'Lo-fi', duration: 200, coverUrl: 'https://picsum.photos/seed/16/300/300', audioUrl: '/audio/sample-1.mp3', plays: 321987, createdAt: now },
  { id: 'song-17', title: 'Starlight Runner', artist: 'Nova', album: 'Electrified', genre: 'Pop', duration: 185, coverUrl: 'https://picsum.photos/seed/17/300/300', audioUrl: '/audio/sample-2.mp3', plays: 412345, createdAt: now },
  { id: 'song-18', title: 'Asphalt Kiss', artist: 'Diamond Drive', album: 'Hardwired', genre: 'Rock', duration: 255, coverUrl: 'https://picsum.photos/seed/11/300/300', audioUrl: '/audio/sample-3.mp3', plays: 495678, createdAt: now },
  { id: 'song-19', title: 'River of Clouds', artist: 'Cosmic Echoes', album: 'Whispering Woods', genre: 'Ambient', duration: 380, coverUrl: 'https://picsum.photos/seed/19/300/300', audioUrl: '/audio/sample-1.mp3', plays: 95432, createdAt: now },
  { id: 'song-20', title: 'Midnight Train', artist: 'Midnight Blossom', album: 'Daybreak', genre: 'Lo-fi', duration: 220, coverUrl: 'https://picsum.photos/seed/20/300/300', audioUrl: '/audio/sample-2.mp3', plays: 387654, createdAt: now }
];

export const playlists: Playlist[] = [
  { id: 'pl-1', name: 'Thủy Triều Thiên Hà', description: 'Hành trình xuyên không gian và thời gian.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/1/300/300', songs: ['song-1', 'song-2'], color: '#2c3e50', createdAt: now },
  { id: 'pl-2', name: 'Lời Thì Thầm Thành Phố', description: 'Những giai điệu lo-fi cho ngày mưa.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/2/300/300', songs: ['song-3', 'song-4', 'song-8'], color: '#8e44ad', createdAt: now },
  { id: 'pl-3', name: 'Điện Tử', description: 'Âm thanh của tương lai.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/3/300/300', songs: ['song-5', 'song-6', 'song-9', 'song-14'], color: '#d35400', createdAt: now },
  { id: 'pl-4', name: 'Tập Trung', description: 'Âm nhạc giúp bạn tập trung.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/7/300/300', songs: ['song-1', 'song-2', 'song-7', 'song-10', 'song-13'], color: '#16a085', createdAt: now },
  { id: 'pl-5', name: 'Thịnh Hành', description: 'Những bản nhạc hot nhất hiện nay.', ownerId: 'system', coverUrl: 'https://picsum.photos/seed/6/300/300', songs: ['song-11', 'song-8', 'song-5', 'song-12'], color: '#c0392b', createdAt: now },
  { id: 'pl-6', name: 'Giấc Mơ Synthwave', description: 'Những bản synthwave kinh điển lấy cảm hứng từ thập niên 80.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/5/300/300', songs: ['song-9', 'song-14'], color: '#f39c12', createdAt: now },
  { id: 'pl-7', name: 'Rock Anthems', description: 'Khi bạn cần vặn âm lượng lên mức 11.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/11/300/300', songs: ['song-11', 'song-12'], color: '#e74c3c', createdAt: now },
  { id: 'pl-8', name: 'Lo-fi Đêm Muộn', description: 'Những giai điệu thư giãn để học bài và nghỉ ngơi.', ownerId: 'user-1', coverUrl: 'https://picsum.photos/seed/4/300/300', songs: ['song-3', 'song-4', 'song-8'], color: '#34495e', createdAt: now },
  { id: 'pl-9', name: 'Tăng Cường Năng Lượng', description: 'Những giai điệu sôi động cho buổi tập luyện của bạn.', ownerId: 'system', coverUrl: 'https://picsum.photos/seed/9/300/300', songs: ['song-5', 'song-11', 'song-17', 'song-18'], color: '#27ae60', createdAt: now },
  { id: 'pl-10', name: 'Thư Giãn Sâu', description: 'Thư giãn tâm trí và cơ thể với những âm thanh ambient.', ownerId: 'system', coverUrl: 'https://picsum.photos/seed/10/300/300', songs: ['song-1', 'song-7', 'song-10', 'song-15'], color: '#2980b9', createdAt: now },
  { id: 'pl-11', name: 'Những Bản Hit Mới', description: 'Cập nhật những bài hát mới nhất trên bảng xếp hạng.', ownerId: 'system', coverUrl: 'https://picsum.photos/seed/12/300/300', songs: ['song-16', 'song-17', 'song-18', 'song-19', 'song-20'], color: '#9b59b6', createdAt: now }
];

export const user: User = {
  id: 'user-1',
  displayName: 'Alex',
  email: 'alex@example.com',
  avatarUrl: 'https://picsum.photos/seed/999/40/40',
  favorites: ['song-5', 'song-11'],
  createdAt: now
};

export const getPlaylistById = (id: string): Playlist | undefined => {
  return playlists.find(p => p.id === id);
}

export const getSongsByIds = (ids: string[]): Song[] => {
  return songs.filter(s => ids.includes(s.id));
}
