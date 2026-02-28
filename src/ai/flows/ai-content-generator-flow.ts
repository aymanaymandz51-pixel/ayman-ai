'use server';
/**
 * @fileOverview A Genkit flow that generates new text content based on a user prompt.
 *
 * - aiContentGenerator - A function that handles the AI content generation process.
 * - AIContentGeneratorInput - The input type for the aiContentGenerator function.
 * - AIContentGeneratorOutput - The return type for the aiContentGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIContentGeneratorInputSchema = z.object({
  prompt: z.string().describe('The user prompt for content generation.'),
});
export type AIContentGeneratorInput = z.infer<typeof AIContentGeneratorInputSchema>;

const AIContentGeneratorOutputSchema = z.object({
  generatedContent: z.string().describe('The AI-generated text content.'),
});
export type AIContentGeneratorOutput = z.infer<typeof AIContentGeneratorOutputSchema>;

export async function aiContentGenerator(input: AIContentGeneratorInput): Promise<AIContentGeneratorOutput> {
  return aiContentGeneratorFlow(input);
}

const aiContentGeneratorPrompt = ai.definePrompt({
  name: 'aiContentGeneratorPrompt',
  input: {schema: AIContentGeneratorInputSchema},
  output: {schema: AIContentGeneratorOutputSchema},
  prompt: `You are an expert content writer. Generate high-quality, creative, and contextually relevant text content based on the following prompt.

Prompt: {{{prompt}}}`,
});

const aiContentGeneratorFlow = ai.defineFlow(
  {
    name: 'aiContentGeneratorFlow',
    inputSchema: AIContentGeneratorInputSchema,
    outputSchema: AIContentGeneratorOutputSchema,
  },
  async input => {
    const {output} = await aiContentGeneratorPrompt(input);
    return output!;
  }
);
