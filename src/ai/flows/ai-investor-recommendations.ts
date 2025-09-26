'use server';
/**
 * @fileOverview AI-powered investor recommendations flow.
 *
 * - getAIInvestorRecommendations - A function that returns a list of investors that match the startup's industry and stage, and also highlights investors most likely to invest in the startup.
 * - AIInvestorRecommendationsInput - The input type for the getAIInvestorRecommendations function.
 * - AIInvestorRecommendationsOutput - The return type for the getAIInvestorRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIInvestorRecommendationsInputSchema = z.object({
  startupIndustry: z.string().describe('The industry of the startup.'),
  startupStage: z.string().describe('The current stage of the startup (e.g., seed, series A, etc.).'),
  startupDescription: z.string().describe('A brief description of the startup and its goals.'),
  investorHistory: z.string().optional().describe('The past investment activity of various investors.'),
});
export type AIInvestorRecommendationsInput = z.infer<typeof AIInvestorRecommendationsInputSchema>;

const AIInvestorRecommendationsOutputSchema = z.object({
  investorRecommendations: z.array(
    z.object({
      name: z.string().describe('The name of the investor.'),
      description: z.string().describe('A short description of the investor and their investment focus.'),
      likelihoodToInvest: z.string().describe('The likelihood of the investor investing in the startup (e.g., high, medium, low).'),
      reason: z.string().describe('The reasoning behind the likelihood to invest.'),
    })
  ).describe('A list of investor recommendations for the startup.'),
});
export type AIInvestorRecommendationsOutput = z.infer<typeof AIInvestorRecommendationsOutputSchema>;

export async function getAIInvestorRecommendations(input: AIInvestorRecommendationsInput): Promise<AIInvestorRecommendationsOutput> {
  return aiInvestorRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiInvestorRecommendationsPrompt',
  input: {schema: AIInvestorRecommendationsInputSchema},
  output: {schema: AIInvestorRecommendationsOutputSchema},
  prompt: `You are an expert venture capital advisor. Given the following information about a startup, provide a list of investors who would be most likely to invest in them.

Startup Industry: {{{startupIndustry}}}
Startup Stage: {{{startupStage}}}
Startup Description: {{{startupDescription}}}

{{#if investorHistory}}
Past Investment History of Investors:
{{{investorHistory}}}
{{/if}}

Consider the startup's industry, stage, and description to identify potential investors. Also, take into account the past investment history of the investors, if provided, to determine their likelihood of investing.

Format your response as a JSON object with a field called "investorRecommendations" which is a list of investor recommendations. Each investor recommendation should include the investor's name, a short description of their investment focus, the likelihood of them investing in the startup (high, medium, low), and a short reason for that likelihood.
`,
});

const aiInvestorRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiInvestorRecommendationsFlow',
    inputSchema: AIInvestorRecommendationsInputSchema,
    outputSchema: AIInvestorRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
