'use server';
/**
 * @fileOverview This file defines a Genkit flow for a general purpose AI chat.
 *
 * - getAIChatResponse - A function that returns a response from the AI.
 * - AIChatInput - The input type for the getAIChatResponse function.
 * - AIChatOutput - The return type for the getAIChatResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatInputSchema = z.object({
  prompt: z.string().describe('The user\'s prompt.'),
});
export type AIChatInput = z.infer<typeof AIChatInputSchema>;

const AIChatOutputSchema = z.object({
  response: z.string().describe('The AI\'s response.'),
});
export type AIChatOutput = z.infer<typeof AIChatOutputSchema>;

export async function getAIChatResponse(
  input: AIChatInput
): Promise<AIChatOutput> {
  return aiChatFlow(input);
}

const chatPrompt = ai.definePrompt({
  name: 'aiChatPrompt',
  input: {schema: AIChatInputSchema},
  output: {schema: AIChatOutputSchema},
  prompt: `You are a helpful AI assistant for Haps-X, an entrepreneurial hub. Answer the user's question.

User's question: {{{prompt}}}

Your answer:`,
});

const aiChatFlow = ai.defineFlow(
  {
    name: 'aiChatFlow',
    inputSchema: AIChatInputSchema,
    outputSchema: AIChatOutputSchema,
  },
  async input => {
    const {output} = await chatPrompt(input);
    return output!;
  }
);
