'use server';
/**
 * @fileOverview المحلل القانوني الذكي - يقوم بتحليل نصوص القضايا المعقدة واستخراج الثغرات القانونية.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AILegalAnalystInputSchema = z.object({
  caseText: z.string().describe('نص القضية أو الواقعة القانونية لتحليلها.'),
});
export type AILegalAnalystInput = z.infer<typeof AILegalAnalystInputSchema>;

const AILegalAnalystOutputSchema = z.object({
  analysis: z.string().describe('التحليل القانوني المفصل مع استخراج الثغرات والمواد النظامية المتعلقة.'),
});
export type AILegalAnalystOutput = z.infer<typeof AILegalAnalystOutputSchema>;

export async function aiLegalAnalyst(input: AILegalAnalystInput): Promise<AILegalAnalystOutput> {
  const { output } = await ai.generate({
    model: 'googleai/gemini-2.5-flash',
    input: input,
    prompt: `أنت مستشار قانوني خبير. قم بتحليل النص القانوني التالي بدقة:
    1. استخراج الوقائع الجوهرية.
    2. تحديد المواد النظامية (القوانين) المحتملة التطبيق.
    3. تحديد نقاط القوة والضعف (الثغرات).
    4. تقديم نصيحة استراتيجية للمحامي.

    النص: {{{caseText}}}`,
    output: { schema: AILegalAnalystOutputSchema }
  });
  return output!;
}
