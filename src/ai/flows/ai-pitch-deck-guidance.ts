'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered feedback and guidance on improving pitch decks.
 *
 * - getPitchDeckGuidance - A function that handles the pitch deck guidance process.
 * - GetPitchDeckGuidanceInput - The input type for the getPitchDeckGuidance function.
 * - GetPitchDeckGuidanceOutput - The return type for the getPitchDeckGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetPitchDeckGuidanceInputSchema = z.object({
  pitchDeckSummary: z
    .string()
    .describe('A summary of the pitch deck content.'),
  startupDetails: z.string().describe('Details about the startup, such as industry, target market, and business model.'),
  specificQuestions: z.string().optional().describe('Specific questions the user has about their pitch deck.'),
});

export type GetPitchDeckGuidanceInput = z.infer<typeof GetPitchDeckGuidanceInputSchema>;

const GetPitchDeckGuidanceOutputSchema = z.object({
  feedback: z.string().describe('AI-powered feedback and guidance on improving the pitch deck.'),
  suggestions: z.string().describe('Specific suggestions for enhancing the pitch deck content and presentation.'),
});

export type GetPitchDeckGuidanceOutput = z.infer<typeof GetPitchDeckGuidanceOutputSchema>;

export async function getPitchDeckGuidance(input: GetPitchDeckGuidanceInput): Promise<GetPitchDeckGuidanceOutput> {
  return getPitchDeckGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pitchDeckGuidancePrompt',
  input: {schema: GetPitchDeckGuidanceInputSchema},
  output: {schema: GetPitchDeckGuidanceOutputSchema},
  prompt: `You are an AI assistant providing expert feedback on startup pitch decks.

  Based on the provided summary of the pitch deck content, startup details, and specific questions, provide actionable feedback and suggestions to improve the pitch deck's effectiveness in attracting investors.

  Pitch Deck Summary: {{{pitchDeckSummary}}}
  Startup Details: {{{startupDetails}}}
  Specific Questions: {{{specificQuestions}}}

  Focus on areas such as clarity, persuasiveness, market analysis, competitive advantage, financial projections, and team expertise.
  Provide concrete examples and recommendations for improvement.
  The feedback and suggestions must be in a single block of text, without numbering or bullet points.
  `,
});

const getPitchDeckGuidanceFlow = ai.defineFlow(
  {
    name: 'getPitchDeckGuidanceFlow',
    inputSchema: GetPitchDeckGuidanceInputSchema,
    outputSchema: GetPitchDeckGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
