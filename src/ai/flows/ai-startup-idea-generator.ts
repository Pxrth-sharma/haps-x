'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating startup ideas based on user interests.
 *
 * It includes the following:
 * - `generateStartupIdeas`: An exported function that takes user interests as input and returns a list of startup ideas.
 * - `StartupIdeasInput`: The input type for the `generateStartupIdeas` function, representing user interests.
 * - `StartupIdeasOutput`: The output type for the `generateStartupIdeas` function, representing a list of startup ideas.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StartupIdeasInputSchema = z.object({
  interests: z
    .string()
    .describe('A comma-separated list of the user\'s interests.'),
});
export type StartupIdeasInput = z.infer<typeof StartupIdeasInputSchema>;

const StartupIdeasOutputSchema = z.object({
  ideas: z
    .array(z.string())
    .describe('A list of startup ideas based on the user interests.'),
});
export type StartupIdeasOutput = z.infer<typeof StartupIdeasOutputSchema>;

export async function generateStartupIdeas(
  input: StartupIdeasInput
): Promise<StartupIdeasOutput> {
  return generateStartupIdeasFlow(input);
}

const startupIdeasPrompt = ai.definePrompt({
  name: 'startupIdeasPrompt',
  input: {schema: StartupIdeasInputSchema},
  output: {schema: StartupIdeasOutputSchema},
  prompt: `You are a startup idea generator. Given a list of user interests, you will generate a list of startup ideas.

User Interests: {{{interests}}}

Startup Ideas:`, // Fixed typo here
});

const generateStartupIdeasFlow = ai.defineFlow(
  {
    name: 'generateStartupIdeasFlow',
    inputSchema: StartupIdeasInputSchema,
    outputSchema: StartupIdeasOutputSchema,
  },
  async input => {
    const {output} = await startupIdeasPrompt(input);
    return output!;
  }
);
