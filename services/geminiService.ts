import { GoogleGenAI, Type, Schema } from "@google/genai";

// Initialize AI Client
// Note: In a real app, you might want to proxy this through a backend to keep keys secure, 
// but for this client-side demo, we use the env var directly.
const getAiClient = () => {
  const apiKey = process.env.API_KEY || '';
  if (!apiKey) {
    console.warn("API Key not found in environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeAudioMetadata = async (filename: string, duration: string): Promise<any> => {
  try {
    const ai = getAiClient();
    
    // Simulating audio analysis based on filename and basic metadata for this demo
    // In a real scenario with File API, we would send the audio buffer.
    const prompt = `
      Analyze this beat file based on its name: "${filename}".
      Suggest a likely Genre, BPM (numeric), Key, Mood (chill, aggressive, emotional, energetic), and 5 search tags.
      Return JSON.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            genre: { type: Type.STRING },
            bpm: { type: Type.NUMBER },
            key: { type: Type.STRING },
            mood: { type: Type.STRING, enum: ['chill', 'aggressive', 'emotional', 'energetic'] },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['genre', 'bpm', 'key', 'mood', 'tags']
        } as Schema
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
};

export const getCompetitorStrategy = async (competitorData: any): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Based on this competitor data: ${JSON.stringify(competitorData)}, 
      provide a 3-bullet point strategy to outperform them on YouTube. 
      Focus on upload timing and content gaps. Keep it concise.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate strategy.";
  } catch (error) {
    console.error("Gemini Strategy Error:", error);
    return "Error generating insights.";
  }
};

export interface ShortsMetadata {
  title: string;
  description: string;
  hashtags: string[];
}

export const generateShortsMetadata = async (beatTitle: string, genre: string): Promise<ShortsMetadata> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Create metadata for a YouTube Short promoting a ${genre} beat named "${beatTitle}".
      1. A viral, click-baity title (under 50 chars).
      2. An engaging description encouraging producers to buy/download (under 150 chars).
      3. 5 trending hashtags.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['title', 'description', 'hashtags']
        } as Schema
      }
    });
    
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Shorts Generator Error:", error);
    return {
      title: beatTitle,
      description: "Check out this new beat!",
      hashtags: ["#beats", "#producer"]
    };
  }
};

export const generateVideoMetadata = async (filename: string): Promise<ShortsMetadata> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Create SEO-optimized YouTube metadata for a music upload (static video) for a file named "${filename}".
      1. A professional title including "(Official Audio)".
      2. A detailed description including social links placeholders and copyright info.
      3. 15 comma-separated tags relevant to the music genre.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['title', 'description', 'hashtags']
        } as Schema
      }
    });
    
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Video Metadata Error:", error);
    return {
      title: filename.replace(/\.[^/.]+$/, "") + " (Official Audio)",
      description: "Stream/Download: [Link]\n\nFollow me on Instagram: @prodyungblake",
      hashtags: ["music", "typebeat", "instrumental"]
    };
  }
};