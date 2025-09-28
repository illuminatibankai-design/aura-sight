"use server";

import { generateAuraDescription } from "@/ai/flows/generate-aura-description";
import { providePersonalizedRecommendations } from "@/ai/flows/provide-personalized-recommendations";
import { AuraFormData } from "@/lib/types";

export async function getAuraAction(data: AuraFormData) {
  try {
    const auraDetails = await generateAuraDescription({
      ...data,
      birthdate: data.birthdate.toISOString().split("T")[0], // Format date as YYYY-MM-DD
    });

    if (!auraDetails) {
      throw new Error("Aura generation failed.");
    }

    const recommendations = await providePersonalizedRecommendations({
      dominantColor: auraDetails.dominantColor,
      auraQualities: auraDetails.perceivedQualities,
    });

    if (!recommendations) {
      throw new Error("Recommendation generation failed.");
    }

    return {
      auraDescription: auraDetails.auraDescription,
      dominantColor: auraDetails.dominantColor,
      perceivedQualities: auraDetails.perceivedQualities,
      recommendations: recommendations.recommendations,
    };
  } catch (error) {
    console.error("Error in getAuraAction:", error);
    throw new Error("An error occurred while communicating with the spiritual realm.");
  }
}
