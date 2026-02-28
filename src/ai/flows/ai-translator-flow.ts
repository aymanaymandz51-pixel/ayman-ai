'use server';
/**
 * @fileOverview A professional AI text translator.
 *
 * - aiTranslator - A function that handles the text translation process.
 * - AITranslatorInput - The input type for the aiTranslator function.
 * - AITranslatorOutput - The return type for the aiTranslator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AITranslatorInputSchema = z.object({
  text: z.string().describe('The text to be translated.'),
  targetLanguage: z.string().describe('The target language for the translation.'),
});
export type AITranslatorInput = z.infer<typeof AITranslatorInputSchema>;

const AITranslatorOutputSchema = z.object({
  translatedText: z.string().describe('The professionally translated text.'),
});
export type AITranslatorOutput = z.infer<typeof AITranslatorOutputSchema>;

export async function aiTranslator(input: AITranslatorInput): Promise<AITranslatorOutput> {
  return aiTranslatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTranslatorPrompt',
  input: {schema: AITranslatorInputSchema},
  output: {schema: AITranslatorOutputSchema},
  prompt: `You are a highly skilled professional translator. Your task is to translate the provided text into the specified target language. Ensure the translation is accurate, contextually appropriate, and maintains a professional tone.

Text to translate:
{{{text}}}

Target language:
{{{targetLanguage}}}

Provide only the translated text in the following JSON format.`,
});

const aiTranslatorFlow = ai.defineFlow(
  {
    name: 'aiTranslatorFlow',
    inputSchema: AITranslatorInputSchema,
    outputSchema: AITranslatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
