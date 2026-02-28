'use server';
/**
 * @fileOverview An AI chat assistant that provides immediate and relevant text responses to user queries.
 *
 * - aiChatAssistant - A function that handles general chat queries.
 * - AIChatAssistantInput - The input type for the aiChatAssistant function.
 * - AIChatAssistantOutput - The return type for the aiChatAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIChatAssistantInputSchema = z.object({
  query: z.string().describe('The user\'s query to the AI chat assistant.'),
});
export type AIChatAssistantInput = z.infer<typeof AIChatAssistantInputSchema>;

const AIChatAssistantOutputSchema = z.object({
  response: z.string().describe('The AI\'s relevant text response to the user\'s query.'),
});
export type AIChatAssistantOutput = z.infer<typeof AIChatAssistantOutputSchema>;

export async function aiChatAssistant(input: AIChatAssistantInput): Promise<AIChatAssistantOutput> {
  return aiChatAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatAssistantPrompt',
  input: { schema: AIChatAssistantInputSchema },
  output: { schema: AIChatAssistantOutputSchema },
  prompt: `You are a helpful AI chat assistant named Aymen AI. You provide immediate, relevant, and comprehensive text responses to a wide range of user queries.
Your goal is to be highly intelligent and assist the user effectively.

User query: {{{query}}}`,
});

const aiChatAssistantFlow = ai.defineFlow(
  {
    name: 'aiChatAssistantFlow',
    inputSchema: AIChatAssistantInputSchema,
    outputSchema: AIChatAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
