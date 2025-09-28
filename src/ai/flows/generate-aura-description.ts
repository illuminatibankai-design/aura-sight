// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Generates a textual description of a user's aura based on their personal information and emotional state.
 *
 * - generateAuraDescription - A function that takes user information and emotional state as input and returns an aura description.
 * - GenerateAuraDescriptionInput - The input type for the generateAuraDescription function.
 * - GenerateAuraDescriptionOutput - The return type for the generateAuraDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAuraDescriptionInputSchema = z.object({
  name: z.string().describe('The user\'s name.'),
  birthdate: z.string().describe('The user\'s birthdate (YYYY-MM-DD).'),
  location: z.string().describe('The user\'s current location.'),
  emotionalState: z.string().describe('The user\'s current emotional state.'),
});
export type GenerateAuraDescriptionInput = z.infer<
  typeof GenerateAuraDescriptionInputSchema
>;

const GenerateAuraDescriptionOutputSchema = z.object({
  auraDescription: z
    .string()
    .describe('A textual description of the user\'s aura.'),
  dominantColor: z.string().describe('The dominant color of the aura.'),
  perceivedQualities: z
    .string()
    .describe('The perceived qualities of the aura.'),
});
export type GenerateAuraDescriptionOutput = z.infer<
  typeof GenerateAuraDescriptionOutputSchema
>;

export async function generateAuraDescription(
  input: GenerateAuraDescriptionInput
): Promise<GenerateAuraDescriptionOutput> {
  return generateAuraDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAuraDescriptionPrompt',
  input: {schema: GenerateAuraDescriptionInputSchema},
  output: {schema: GenerateAuraDescriptionOutputSchema},
  prompt: `You are an aura reader. Please analyze the following information about a person and generate a textual description of their aura, including its dominant color and perceived qualities.\n\nName: {{{name}}}\nBirthdate: {{{birthdate}}}\nLocation: {{{location}}}\nEmotional State: {{{emotionalState}}}\n\nAura Description:`,}
);

const generateAuraDescriptionFlow = ai.defineFlow(
  {
    name: 'generateAuraDescriptionFlow',
    inputSchema: GenerateAuraDescriptionInputSchema,
    outputSchema: GenerateAuraDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
