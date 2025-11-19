'use server';
/**
 * @fileOverview AI-powered music recommendations based on user listening history and preferences.
 *
 * - recommendSongs - A function that handles the recommendation process.
 * - RecommendSongsInput - The input type for the recommendSongs function.
 * - RecommendSongsOutput - The return type for the recommendSongs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendSongsInputSchema = z.object({
  userHistory: z.array(
    z.object({
      songId: z.string().describe('The ID of the song that was played.'),
      playedAt: z.string().datetime().describe('The timestamp when the song was played.'),
    })
  ).optional().describe("The user's listening history."),
  genres: z.array(z.string()).optional().describe("The user's favorite genres."),
  newMusicData: z.string().optional().describe("A data URI containing information about newly released music. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});

export type RecommendSongsInput = z.infer<typeof RecommendSongsInputSchema>;

const RecommendSongsOutputSchema = z.object({
  recommendedSongs: z.array(z.string()).describe('An array of recommended song IDs.'),
});

export type RecommendSongsOutput = z.infer<typeof RecommendSongsOutputSchema>;

export async function recommendSongs(input: RecommendSongsInput): Promise<RecommendSongsOutput> {
  return recommendSongsFlow(input);
}

const newMusicTool = ai.defineTool({
  name: 'getNewMusic',
  description: 'Retrieves information about newly released music from a provided data source.',
  inputSchema: z.object({
    musicDataUri: z.string().describe(
      "A data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  }),
  outputSchema: z.array(z.string()).describe('An array of new songs.'),
}, async (input) => {
  // TODO: Implement the actual data extraction from the data URI
  // For now, return an empty array
  return [];
});


const recommendSongsPrompt = ai.definePrompt({
  name: 'recommendSongsPrompt',
  input: {schema: RecommendSongsInputSchema},
  output: {schema: RecommendSongsOutputSchema},
  tools: [newMusicTool],
  prompt: `You are a music recommendation expert. Based on the user's listening history and preferences, recommend songs they might like.

{{#if userHistory}}
User History:
{{#each userHistory}}
- Song ID: {{this.songId}}, Played at: {{this.playedAt}}
{{/each}}
{{/if}}

{{#if genres}}
Favorite Genres: {{genres}}
{{/if}}

{{#if newMusicData}}
New Music Info: {{newMusicData}}
{{/if}}

{{#if newMusicData}}
Based on the new music data, use the getNewMusic tool to enhance the recommendations.
{{/if}}

Recommend songs based on this information. Only provide an array of song IDs in the output.
`,
});

const recommendSongsFlow = ai.defineFlow(
  {
    name: 'recommendSongsFlow',
    inputSchema: RecommendSongsInputSchema,
    outputSchema: RecommendSongsOutputSchema,
  },
  async input => {
    const {output} = await recommendSongsPrompt(input);
    return output!;
  }
);
