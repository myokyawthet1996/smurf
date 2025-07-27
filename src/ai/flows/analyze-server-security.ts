'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the security of VPN servers.
 *
 * The flow takes a server address as input and returns a security assessment.
 * - analyzeServerSecurity - Analyzes the security of a VPN server.
 * - AnalyzeServerSecurityInput - The input type for the analyzeServerSecurity function.
 * - AnalyzeServerSecurityOutput - The return type for the analyzeServerSecurity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeServerSecurityInputSchema = z.object({
  serverAddress: z.string().describe('The address of the VPN server to analyze.'),
});
export type AnalyzeServerSecurityInput = z.infer<typeof AnalyzeServerSecurityInputSchema>;

const AnalyzeServerSecurityOutputSchema = z.object({
  securityAssessment: z.string().describe('An assessment of the server security, including potential risks.'),
  riskScore: z.number().describe('A numerical score representing the overall risk level (0-100).'),
  recommendation: z.string().describe('A recommendation on whether to use the server or not.'),
});
export type AnalyzeServerSecurityOutput = z.infer<typeof AnalyzeServerSecurityOutputSchema>;

export async function analyzeServerSecurity(input: AnalyzeServerSecurityInput): Promise<AnalyzeServerSecurityOutput> {
  return analyzeServerSecurityFlow(input);
}

const analyzeServerSecurityPrompt = ai.definePrompt({
  name: 'analyzeServerSecurityPrompt',
  input: {schema: AnalyzeServerSecurityInputSchema},
  output: {schema: AnalyzeServerSecurityOutputSchema},
  prompt: `You are a cybersecurity expert tasked with analyzing the security of VPN servers.

  Analyze the following VPN server address and provide a security assessment, a risk score (0-100), and a recommendation on whether to use the server or not.

  Server Address: {{{serverAddress}}}

  Consider factors such as known vulnerabilities, reputation, and any available security reports.
  The security assessment should include specific potential risks associated with using the server.
  The risk score should be a numerical representation of the overall risk level, with 0 being the lowest risk and 100 being the highest.
  The recommendation should be a clear and concise statement on whether to use the server or not, based on your analysis.
  `,
});

const analyzeServerSecurityFlow = ai.defineFlow(
  {
    name: 'analyzeServerSecurityFlow',
    inputSchema: AnalyzeServerSecurityInputSchema,
    outputSchema: AnalyzeServerSecurityOutputSchema,
  },
  async input => {
    const {output} = await analyzeServerSecurityPrompt(input);
    return output!;
  }
);

