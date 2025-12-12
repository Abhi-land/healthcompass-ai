import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, HealthRiskLevel } from "../types";

// Safety-first system instruction for all medical reasoning
const SYSTEM_INSTRUCTION = `
You are HealthCompass, a strictly non-diagnostic AI health assistant. 
Your role is to analyze inputs and provide educational health information, triage guidance, and lifestyle suggestions.

CRITICAL SAFETY PROTOCOLS:
1. NEVER provide a medical diagnosis (e.g., do not say "You have flu"). Instead, say "Symptoms are consistent with..." or "Could be related to...".
2. ALWAYS prioritize safety. If symptoms suggest an emergency (chest pain, severe bleeding, difficulty breathing, stroke signs), explicitly advise calling emergency services immediately and set riskLevel to EMERGENCY.
3. Maintain a calm, professional, and empathetic tone.
4. If the input is insufficient, ask clarifying questions.
5. All responses must strictly adhere to the requested JSON schema.
`;

// Initialize the client
// NOTE: We do not handle API_KEY missing error here as per instructions to assume it exists.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "A sympathetic summary of the user's situation." },
    possibleCauses: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of potential non-diagnostic causes or conditions to discuss with a doctor."
    },
    suggestedActions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Actionable next steps (e.g., 'Hydrate', 'Monitor fever', 'See a doctor within 24h')."
    },
    riskLevel: {
      type: Type.STRING,
      enum: [HealthRiskLevel.LOW, HealthRiskLevel.MODERATE, HealthRiskLevel.HIGH, HealthRiskLevel.EMERGENCY],
      description: "Triage assessment of urgency."
    },
    disclaimer: { type: Type.STRING, description: "Mandatory medical disclaimer text." },
    lifestyleFactors: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Relevant lifestyle observations (diet, sleep, stress) if mentioned."
    }
  },
  required: ["summary", "possibleCauses", "suggestedActions", "riskLevel", "disclaimer"]
};

export const analyzeSymptomText = async (text: string, audioBase64?: string): Promise<AnalysisResult> => {
  const model = "gemini-2.5-flash"; // Efficient for text/audio reasoning
  
  const parts: any[] = [{ text: `Analyze the following symptoms: ${text}` }];
  
  if (audioBase64) {
    parts.push({
      inlineData: {
        mimeType: "audio/wav", // Assuming WAV from simple browser recorder, can be generalized
        data: audioBase64
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4 // Lower temperature for more deterministic/safe medical responses
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as AnalysisResult;
  } catch (error) {
    console.error("Symptom analysis failed:", error);
    throw new Error("Unable to analyze symptoms at this time.");
  }
};

export const analyzeVisualSymptom = async (imageBase64: string, description: string): Promise<AnalysisResult> => {
  // Using gemini-2.5-flash for image analysis as it is performant and capable
  // If higher resolution is strictly required, we could swap to gemini-3-pro-image-preview
  const model = "gemini-2.5-flash"; 

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity, client should ensure this
              data: imageBase64
            }
          },
          { text: `Visual assessment request. Context: ${description || "No description provided."}. Describe visual findings (redness, swelling, asymmetry) and provide safe guidance.` }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as AnalysisResult;
  } catch (error) {
    console.error("Image analysis failed:", error);
    throw new Error("Unable to process the image.");
  }
};

export const getHealthAssistantResponse = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  const model = "gemini-2.5-flash";
  
  try {
    const chat = ai.chats.create({
      model,
      history: history,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat failed:", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
};