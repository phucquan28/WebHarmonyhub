'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate a playlist description based on the playlist name.
 * 
 * @remarks
 * The flow uses a language model to generate a creative and engaging description for a given playlist name.
 * 
 * @exports generatePlaylistDescription - The main function to generate a playlist description.
 * @exports GeneratePlaylistDescriptionInput - The input type for the generatePlaylistDescription function.
 * @exports GeneratePlaylistDescriptionOutput - The output type for the generatePlaylistDescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePlaylistDescriptionInputSchema = z.object({
  playlistName: z.string().describe('Tên của danh sách phát.'),
});

export type GeneratePlaylistDescriptionInput = z.infer<typeof GeneratePlaylistDescriptionInputSchema>;

const GeneratePlaylistDescriptionOutputSchema = z.object({
  description: z.string().describe('Một mô tả sáng tạo và hấp dẫn cho danh sách phát.'),
});

export type GeneratePlaylistDescriptionOutput = z.infer<typeof GeneratePlaylistDescriptionOutputSchema>;

export async function generatePlaylistDescription(
  input: GeneratePlaylistDescriptionInput
): Promise<GeneratePlaylistDescriptionOutput> {
  return generatePlaylistDescriptionFlow(input);
}

const playlistDescriptionPrompt = ai.definePrompt({
  name: 'playlistDescriptionPrompt',
  input: { schema: GeneratePlaylistDescriptionInputSchema },
  output: { schema: GeneratePlaylistDescriptionOutputSchema },
  prompt: `Tạo một mô tả sáng tạo và hấp dẫn cho danh sách phát có tên "{{{{playlistName}}}}". Mô tả không được dài quá 50 từ.`,
});

const generatePlaylistDescriptionFlow = ai.defineFlow(
  {
    name: 'generatePlaylistDescriptionFlow',
    inputSchema: GeneratePlaylistDescriptionInputSchema,
    outputSchema: GeneratePlaylistDescriptionOutputSchema,
  },
  async input => {
    const { output } = await playlistDescriptionPrompt(input);
    return output!;
  }
);
