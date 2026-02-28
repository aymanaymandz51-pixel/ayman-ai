'use server';
/**
 * @fileOverview خبير صياغة العقود - يقوم بإنشاء مسودات عقود قانونية رصينة بناءً على شروط المستخدم.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIContractDraftingInputSchema = z.object({
  contractType: z.string().describe('نوع العقد (مثلاً: بيع، إيجار، عمل).'),
  parties: z.string().describe('أطراف العقد.'),
  keyTerms: z.string().describe('الشروط الأساسية المراد إدراجها.'),
});
export type AIContractDraftingInput = z.infer<typeof AIContractDraftingInputSchema>;

const AIContractDraftingOutputSchema = z.object({
  contractDraft: z.string().describe('مسودة العقد القانونية الكاملة باللغة العربية الفصحى.'),
});
export type AIContractDraftingOutput = z.infer<typeof AIContractDraftingOutputSchema>;

export async function aiContractDrafting(input: AIContractDraftingInput): Promise<AIContractDraftingOutput> {
  const { output } = await ai.generate({
    model: 'googleai/gemini-2.5-flash',
    input: input,
    prompt: `أنت خبير في القانون المدني والتجاري. قم بصياغة مسودة عقد احترافية باللغة العربية الفصحى بناءً على البيانات التالية:
    نوع العقد: {{{contractType}}}
    الأطراف: {{{parties}}}
    الشروط الأساسية: {{{keyTerms}}}
    
    يجب أن يتضمن العقد الديباجة، البنود القانونية، الالتزامات، شروط الفسخ، والقانون الواجب التطبيق.`,
    output: { schema: AIContractDraftingOutputSchema }
  });
  return output!;
}
