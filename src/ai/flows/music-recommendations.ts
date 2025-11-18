'use server';

/**
 * @fileOverview AI-powered music recommendations based on user listening history and preferences.
 *
 * - musicRecommendations - A function that handles the recommendation process.
 * - MusicRecommendationsInput - The input type for the musicRecommendations function.
 * - MusicRecommendationsOutput - The return type for the musicRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MusicRecommendationsInputSchema = z.object({
  userHistory: z.array(
    z.object({
      songId: z.string().describe('The ID of the song played.'),
      playedAt: z.string().datetime().describe('The timestamp when the song was played.'),
    })
  ).optional().describe('The user listening history.'),
  genres: z.array(z.string()).optional().describe('The user preferred genres'),
  newMusicData: z.string().optional().describe('Data URI containing information about newly released music.  Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'),
});

export type MusicRecommendationsInput = z.infer<typeof MusicRecommendationsInputSchema>;

const MusicRecommendationsOutputSchema = z.object({
  recommendedSongs: z.array(z.string()).describe('An array of recommended song IDs.'),
});

export type MusicRecommendationsOutput = z.infer<typeof MusicRecommendationsOutputSchema>;

export async function musicRecommendations(input: MusicRecommendationsInput): Promise<MusicRecommendationsOutput> {
  return musicRecommendationsFlow(input);
}

const newMusicTool = ai.defineTool({
  name: 'getNewMusic',
  description: 'Retrieves information about newly released music from a provided data source.',
  inputSchema: z.object({
    musicDataUri: z.string().describe(
      "A data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  }),
  outputSchema: z.array(z.string()).describe('Array of new songs.'),
}, async (input) => {
  // TODO: Implement the actual data extraction from the data URI
  // For now, return an empty array
  return [];
});


const musicRecommendationsPrompt = ai.definePrompt({
  name: 'musicRecommendationsPrompt',
  input: {schema: MusicRecommendationsInputSchema},
  output: {schema: MusicRecommendationsOutputSchema},
  tools: [newMusicTool],
  prompt: `You are a music recommendation expert. Based on the user\'s listening history and preferences, recommend songs they might enjoy.

{{#if userHistory}}
User History:
{{#each userHistory}}
- Song ID: {{this.songId}}, Played At: {{this.playedAt}}
{{/each}}
{{/if}}

{{#if genres}}
Preferred Genres: {{genres}}
{{/if}}

{{#if newMusicData}}
New Music Information: {{newMusicData}}
{{/if}}

{{#if newMusicData}}
Based on the new music data, use the getNewMusic tool to enhance recommendations.
{{/if}}

Recommend songs based on this information. Provide only an array of song IDs in the output.
`,
});

const musicRecommendationsFlow = ai.defineFlow(
  {
    name: 'musicRecommendationsFlow',
    inputSchema: MusicRecommendationsInputSchema,
    outputSchema: MusicRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await musicRecommendationsPrompt(input);
    return output!;
  }
);
