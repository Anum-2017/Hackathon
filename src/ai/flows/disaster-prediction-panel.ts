'use server';

/**
 * @fileOverview Provides AI-powered predictions for floods, heatwaves, and air pollution.
 *
 * - getDisasterPredictions - A function that returns disaster predictions.
 * - DisasterPredictionsInput - The input type for the getDisasterPredictions function.
 * - DisasterPredictionsOutput - The return type for the getDisasterPredictions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DisasterPredictionsInputSchema = z.object({
  location: z.string().describe('The location for which to predict disasters.'),
});
export type DisasterPredictionsInput = z.infer<typeof DisasterPredictionsInputSchema>;

const DisasterPredictionsOutputSchema = z.object({
  floodRisk: z.string().describe('The predicted risk of flooding in the area.'),
  heatwaveRisk: z.string().describe('The predicted risk of a heatwave in the area.'),
  airPollutionRisk: z.string().describe('The predicted risk of air pollution in the area.'),
});
export type DisasterPredictionsOutput = z.infer<typeof DisasterPredictionsOutputSchema>;

export async function getDisasterPredictions(input: DisasterPredictionsInput): Promise<DisasterPredictionsOutput> {
  return disasterPredictionFlow(input);
}

const disasterPredictionPrompt = ai.definePrompt({
  name: 'disasterPredictionPrompt',
  input: {schema: DisasterPredictionsInputSchema},
  output: {schema: DisasterPredictionsOutputSchema},
  prompt: `You are an AI assistant providing disaster predictions for a given location.

  Provide a risk assessment for floods, heatwaves, and air pollution for the following location:
  {{{location}}}

  Output the predictions in JSON format.
  {
    "floodRisk": "<risk_level>",
    "heatwaveRisk": "<risk_level>",
    "airPollutionRisk": "<risk_level>"
  }`,
});

const disasterPredictionFlow = ai.defineFlow(
  {
    name: 'disasterPredictionFlow',
    inputSchema: DisasterPredictionsInputSchema,
    outputSchema: DisasterPredictionsOutputSchema,
  },
  async input => {
    const {output} = await disasterPredictionPrompt(input);
    return output!;
  }
);
