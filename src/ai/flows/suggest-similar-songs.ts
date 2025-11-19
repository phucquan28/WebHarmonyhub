'use server';

/**
 * @fileOverview Suggests similar songs based on the current song playing.
 *
 * - suggestSimilarSongs - A function that suggests similar songs.
 * - SuggestSimilarSongsInput - The input type for the suggestSimilarSongs function.
 * - SuggestSimilarSongsOutput - The return type for the suggestSimilarSongs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSimilarSongsInputSchema = z.object({
  title: z.string().describe('The title of the song.'),
  artist: z.string().describe('The artist of the song.'),
  genre: z.string().describe('The genre of the song.'),
  lyrics: z.string().optional().describe('The lyrics of the song.'),
});

export type SuggestSimilarSongsInput = z.infer<typeof SuggestSimilarSongsInputSchema>;

const SuggestSimilarSongsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the suggested song.'),
      artist: z.string().describe('The artist of the suggested song.'),
    })
  ).describe('A list of similar songs.'),
});

export type SuggestSimilarSongsOutput = z.infer<typeof SuggestSimilarSongsOutputSchema>;

export async function suggestSimilarSongs(input: SuggestSimilarSongsInput): Promise<SuggestSimilarSongsOutput> {
  return suggestSimilarSongsFlow(input);
}

const suggestSimilarSongsPrompt = ai.definePrompt({
  name: 'suggestSimilarSongsPrompt',
  input: {schema: SuggestSimilarSongsInputSchema},
  output: {schema: SuggestSimilarSongsOutputSchema},
  prompt: `You are a music expert. Based on the title, artist, genre, and lyrics of a song, you will suggest other similar songs.

  Title: {{{title}}}
  Artist: {{{artist}}}
  Genre: {{{genre}}}
  Lyrics: {{{lyrics}}}

  Suggest 5 similar songs, returning the title and artist for each.`,
});

const suggestSimilarSongsFlow = ai.defineFlow(
  {
    name: 'suggestSimilarSongsFlow',
    inputSchema: SuggestSimilarSongsInputSchema,
    outputSchema: SuggestSimilarSongsOutputSchema,
  },
  async input => {
    const {output} = await suggestSimilarSongsPrompt(input);
    return output!;
  }
);
