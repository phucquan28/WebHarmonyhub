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
      songId: z.string().describe('ID của bài hát đã phát.'),
      playedAt: z.string().datetime().describe('Dấu thời gian khi bài hát được phát.'),
    })
  ).optional().describe('Lịch sử nghe của người dùng.'),
  genres: z.array(z.string()).optional().describe('Thể loại ưa thích của người dùng'),
  newMusicData: z.string().optional().describe('URI dữ liệu chứa thông tin về nhạc mới phát hành. Định dạng dự kiến: \'data:<mimetype>;base64,<encoded_data>\'.'),
});

export type MusicRecommendationsInput = z.infer<typeof MusicRecommendationsInputSchema>;

const MusicRecommendationsOutputSchema = z.object({
  recommendedSongs: z.array(z.string()).describe('Một mảng các ID bài hát được đề xuất.'),
});

export type MusicRecommendationsOutput = z.infer<typeof MusicRecommendationsOutputSchema>;

export async function musicRecommendations(input: MusicRecommendationsInput): Promise<MusicRecommendationsOutput> {
  return musicRecommendationsFlow(input);
}

const newMusicTool = ai.defineTool({
  name: 'getNewMusic',
  description: 'Truy xuất thông tin về nhạc mới phát hành từ một nguồn dữ liệu được cung cấp.',
  inputSchema: z.object({
    musicDataUri: z.string().describe(
      "Một URI dữ liệu phải bao gồm loại MIME và sử dụng mã hóa Base64. Định dạng dự kiến: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  }),
  outputSchema: z.array(z.string()).describe('Mảng các bài hát mới.'),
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
  prompt: `Bạn là một chuyên gia đề xuất âm nhạc. Dựa trên lịch sử nghe và sở thích của người dùng, hãy đề xuất những bài hát họ có thể thích.

{{#if userHistory}}
Lịch sử người dùng:
{{#each userHistory}}
- ID bài hát: {{this.songId}}, Phát lúc: {{this.playedAt}}
{{/each}}
{{/if}}

{{#if genres}}
Thể loại ưa thích: {{genres}}
{{/if}}

{{#if newMusicData}}
Thông tin nhạc mới: {{newMusicData}}
{{/if}}

{{#if newMusicData}}
Dựa trên dữ liệu nhạc mới, sử dụng công cụ getNewMusic để nâng cao đề xuất.
{{/if}}

Đề xuất các bài hát dựa trên thông tin này. Chỉ cung cấp một mảng ID bài hát trong đầu ra.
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
