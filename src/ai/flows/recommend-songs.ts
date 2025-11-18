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
      songId: z.string().describe('ID của bài hát đã phát.'),
      playedAt: z.string().datetime().describe('Dấu thời gian khi bài hát được phát.'),
    })
  ).optional().describe('Lịch sử nghe của người dùng.'),
  genres: z.array(z.string()).optional().describe('Thể loại ưa thích của người dùng'),
  newMusicData: z.string().optional().describe('URI dữ liệu chứa thông tin về nhạc mới phát hành. Định dạng dự kiến: \'data:<mimetype>;base64,<encoded_data>\'.'),
});

export type RecommendSongsInput = z.infer<typeof RecommendSongsInputSchema>;

const RecommendSongsOutputSchema = z.object({
  recommendedSongs: z.array(z.string()).describe('Một mảng các ID bài hát được đề xuất.'),
});

export type RecommendSongsOutput = z.infer<typeof RecommendSongsOutputSchema>;

export async function recommendSongs(input: RecommendSongsInput): Promise<RecommendSongsOutput> {
  return recommendSongsFlow(input);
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


const recommendSongsPrompt = ai.definePrompt({
  name: 'recommendSongsPrompt',
  input: {schema: RecommendSongsInputSchema},
  output: {schema: RecommendSongsOutputSchema},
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
