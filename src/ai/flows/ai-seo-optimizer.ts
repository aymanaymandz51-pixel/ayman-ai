'use server';
/**
 * @fileOverview AI SEO Optimizer for content ranking.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AISeoInputSchema = z.object({
  content: z.string().describe('The content or keywords to optimize for SEO.'),
});
export type AISeoInput = z.infer<typeof AISeoInputSchema>;

const AISeoOutputSchema = z.object({
  optimizedStrategy: z.string().describe('Detailed SEO keywords and strategy recommendations.'),
});
export type AISeoOutput = z.infer<typeof AISeoOutputSchema>;

export async function aiSeoOptimizer(input: AISeoInput): Promise<AISeoOutput> {
  return aiSeoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSeoPrompt',
  input: { schema: AISeoInputSchema },
  output: { schema: AISeoOutputSchema },
  prompt: `You are an SEO expert. Analyze the following content and provide keywords, meta descriptions, and strategy improvements to rank on the first page of search results.

Content: {{{content}}}`,
});

const aiSeoFlow = ai.defineFlow(
  {
    name: 'aiSeoFlow',
    inputSchema: AISeoInputSchema,
    outputSchema: AISeoOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
