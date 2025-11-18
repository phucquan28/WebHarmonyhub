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
  playlistName: z.string().describe('The name of the playlist.'),
});

export type GeneratePlaylistDescriptionInput = z.infer<typeof GeneratePlaylistDescriptionInputSchema>;

const GeneratePlaylistDescriptionOutputSchema = z.object({
  description: z.string().describe('A creative and engaging description for the playlist.'),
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
  prompt: `Generate a creative and engaging description for a playlist named "{{{{playlistName}}}}". The description should be no more than 50 words.`,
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
