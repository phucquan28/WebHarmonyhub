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
  title: z.string().describe('Tiêu đề của bài hát.'),
  artist: z.string().describe('Nghệ sĩ của bài hát.'),
  genre: z.string().describe('Thể loại của bài hát.'),
  lyrics: z.string().optional().describe('Lời của bài hát.'),
});

export type SuggestSimilarSongsInput = z.infer<typeof SuggestSimilarSongsInputSchema>;

const SuggestSimilarSongsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('Tiêu đề của bài hát được đề xuất.'),
      artist: z.string().describe('Nghệ sĩ của bài hát được đề xuất.'),
    })
  ).describe('Một danh sách các bài hát tương tự.'),
});

export type SuggestSimilarSongsOutput = z.infer<typeof SuggestSimilarSongsOutputSchema>;

export async function suggestSimilarSongs(input: SuggestSimilarSongsInput): Promise<SuggestSimilarSongsOutput> {
  return suggestSimilarSongsFlow(input);
}

const suggestSimilarSongsPrompt = ai.definePrompt({
  name: 'suggestSimilarSongsPrompt',
  input: {schema: SuggestSimilarSongsInputSchema},
  output: {schema: SuggestSimilarSongsOutputSchema},
  prompt: `Bạn là một chuyên gia âm nhạc. Dựa vào tiêu đề, nghệ sĩ, thể loại và lời của một bài hát, bạn sẽ đề xuất các bài hát tương tự khác.

  Tiêu đề: {{{title}}}
  Nghệ sĩ: {{{artist}}}
  Thể loại: {{{genre}}}
  Lời bài hát: {{{lyrics}}}

  Đề xuất 5 bài hát tương tự, trả về tiêu đề và nghệ sĩ cho mỗi bài.`,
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
