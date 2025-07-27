"use server";

import {
  analyzeServerSecurity,
  type AnalyzeServerSecurityOutput,
} from "@/ai/flows/analyze-server-security";

export async function getSecurityAnalysis(
  serverAddress: string
): Promise<{
  error?: string;
  data?: AnalyzeServerSecurityOutput;
}> {
  if (!serverAddress) {
    return {
      error: "Invalid server address.",
    };
  }

  try {
    const result = await analyzeServerSecurity({ serverAddress });
    return { data: result };
  } catch (error) {
    console.error("Error analyzing server security:", error);
    return {
      error: "Failed to analyze server security. Please try again later.",
    };
  }
}
