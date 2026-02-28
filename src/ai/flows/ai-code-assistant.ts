'use server';
/**
 * @fileOverview A professional AI code assistant for debugging and writing code.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AICodeAssistantInputSchema = z.object({
  codeQuery: z.string().describe('The programming question or code snippet.'),
});
export type AICodeAssistantInput = z.infer<typeof AICodeAssistantInputSchema>;

const AICodeAssistantOutputSchema = z.object({
  solution: z.string().describe('The optimized code or debugging solution.'),
});
export type AICodeAssistantOutput = z.infer<typeof AICodeAssistantOutputSchema>;

export async function aiCodeAssistant(input: AICodeAssistantInput): Promise<AICodeAssistantOutput> {
  return aiCodeAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCodeAssistantPrompt',
  input: { schema: AICodeAssistantInputSchema },
  output: { schema: AICodeAssistantOutputSchema },
  prompt: `You are an elite software engineer. Solve the following programming challenge or debug the code. 
Provide clean, efficient, and well-commented code.

User Query: {{{codeQuery}}}`,
});

const aiCodeAssistantFlow = ai.defineFlow(
  {
    name: 'aiCodeAssistantFlow',
    inputSchema: AICodeAssistantInputSchema,
    outputSchema: AICodeAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
