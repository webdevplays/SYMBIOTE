import { GoogleGenAI } from "@google/genai";
import { Organism } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateOrganismDescription(organism: Organism): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, atmospheric, biological description (max 3 sentences) for a digital organism with the following traits:
      Stage: ${organism.stage}
      Health: ${organism.health}%
      Traits: Resilience ${organism.traits.resilience}, Virulence ${organism.traits.virulence}, Metabolism ${organism.traits.metabolism}, Adaptability ${organism.traits.adaptability}, Regeneration ${organism.traits.regeneration}
      Mutations: ${organism.mutations.map(m => m.name).join(", ") || "None"}
      
      The tone should be sci-fi, slightly eerie, and clinical.`,
    });

    return response.text || "A mysterious biological entity pulsing with digital life.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The organism pulses with a rhythmic, alien frequency, its digital DNA weaving through the void.";
  }
}

export async function generateMutationFlavorText(mutationName: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a one-sentence flavor text for a biological mutation called "${mutationName}". It should sound like a scientific observation of a strange phenomenon.`,
    });

    return response.text || "The cellular structure begins to rearrange in patterns that defy known biological laws.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "A spontaneous rearrangement of genetic markers has been observed.";
  }
}
