'use server';

/**
 * @fileOverview A mentor matching AI agent.
 *
 * - mentorMatching - A function that handles the mentor matching process.
 * - MentorMatchingInput - The input type for the mentorMatching function.
 * - MentorMatchingOutput - The return type for the mentorMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MentorMatchingInputSchema = z.object({
  startupIndustry: z.string().describe('The industry of the startup.'),
  startupStage: z.string().describe('The current stage of the startup (e.g., idea, seed, Series A).'),
  startupNeeds: z.string().describe('Specific needs or challenges the startup is facing (e.g., fundraising, marketing, product development).'),
  mentorSpecialties: z.string().describe('The specialties of the mentor you want to be matched with (e.g., fundraising, marketing, product development).'),
});

export type MentorMatchingInput = z.infer<typeof MentorMatchingInputSchema>;

const MentorMatchingOutputSchema = z.object({
  mentorName: z.string().describe('The name of the recommended mentor.'),
  mentorSpecialties: z.string().describe('The specialties of the recommended mentor.'),
  mentorBio: z.string().describe('A short biography of the recommended mentor.'),
  reasoning: z.string().describe('Why this mentor is a good fit for the startup based on their industry, stage, and needs.'),
});

export type MentorMatchingOutput = z.infer<typeof MentorMatchingOutputSchema>;

export async function mentorMatching(input: MentorMatchingInput): Promise<MentorMatchingOutput> {
  return mentorMatchingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mentorMatchingPrompt',
  input: {schema: MentorMatchingInputSchema},
  output: {schema: MentorMatchingOutputSchema},
  prompt: `You are an expert mentor matching system that suggests suitable mentors for startups based on their industry, stage, and needs.

  Given the following startup information, recommend a mentor and explain why they are a good fit:

  Startup Industry: {{{startupIndustry}}}
  Startup Stage: {{{startupStage}}}
  Startup Needs: {{{startupNeeds}}}
  Mentor Specialties: {{{mentorSpecialties}}}

  Ensure the mentor is well-suited to address the startup's specific challenges and provide relevant guidance.
  Explain your reasoning for the recommendation.
  `,
});

const mentorMatchingFlow = ai.defineFlow(
  {
    name: 'mentorMatchingFlow',
    inputSchema: MentorMatchingInputSchema,
    outputSchema: MentorMatchingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
