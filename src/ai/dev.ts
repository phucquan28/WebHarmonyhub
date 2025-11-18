import { config } from 'dotenv';
config();

import '@/ai/flows/generate-playlist-description.ts';
import '@/ai/flows/recommend-songs.ts';
import '@/ai/flows/suggest-similar-songs.ts';
import '@/ai/flows/music-recommendations.ts';