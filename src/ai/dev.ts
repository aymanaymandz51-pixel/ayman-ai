import { config } from 'dotenv';
config();

import '@/ai/flows/ai-content-generator-flow.ts';
import '@/ai/flows/ai-summarizer.ts';
import '@/ai/flows/ai-translator-flow.ts';
import '@/ai/flows/ai-chat-assistant-flow.ts';