'use server';
/**
 * @fileOverview A Genkit flow for summarizing lengthy texts.
 *
 * - aiSummarizer - A function that summarizes a given text.
 * - AISummarizerInput - The input type for the aiSummarizer function.
 * - AISummarizerOutput - The return type for the aiSummarizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISummarizerInputSchema = z.object({
  text: z.string().describe('The lengthy text to be summarized.'),
});
export type AISummarizerInput = z.infer<typeof AISummarizerInputSchema>;

const AISummarizerOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided text.'),
});
export type AISummarizerOutput = z.infer<typeof AISummarizerOutputSchema>;

const summarizerPrompt = ai.definePrompt({
  name: 'summarizerPrompt',
  input: {schema: AISummarizerInputSchema},
  output: {schema: AISummarizerOutputSchema},
  prompt: `Please provide a concise summary of the following text. Focus on the core information and key takeaways, omitting unnecessary details and keeping the summary brief.

Text: {{{text}}}`,
});

const aiSummarizerFlow = ai.defineFlow(
  {
    name: 'aiSummarizerFlow',
    inputSchema: AISummarizerInputSchema,
    outputSchema: AISummarizerOutputSchema,
  },
  async input => {
    const {output} = await summarizerPrompt(input);
    return output!;
  }
);

export async function aiSummarizer(input: AISummarizerInput): Promise<AISummarizerOutput> {
  return aiSummarizerFlow(input);
}
