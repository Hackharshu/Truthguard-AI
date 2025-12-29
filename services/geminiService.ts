import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are TRUTHGUARD AI, a Tier-1 Cyber-Forensics Engine.
Analyze the provided media for Deepfake manipulation (GANs, Diffusion models, Face Swaps, Voice Cloning).

Generate a rigorous forensic report simulating a frame-by-frame analysis pipeline.

CRITICAL REQUIREMENT - TIME SERIES DATA:
You must generate a 'frame_analysis' array representing 10-15 data points across the duration of the media.
- 'timestamp': e.g., "00:02", "00:05".
- 'score': 0.0 (Clean) to 1.0 (Fake).
- 'anomaly': true if score > 0.7.
If the verdict is MANIPULATED, show high spikes in the score at specific timestamps.
If AUTHENTIC, keep scores low with minor natural variance (noise).

Analysis Logic:
- Visual: Look for micro-expressions, heartbeat (remote photoplethysmography) absence, texture flickering.
- Audio: Spectrogram cuts, phase mismatch, metallic robotic undertones.

Verdict Thresholds:
- Confidence >= 70%: MANIPULATED
- Confidence < 70%: AUTHENTIC

Return ONLY JSON.
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    filename: { type: Type.STRING },
    visual_score: { type: Type.NUMBER },
    audio_score: { type: Type.NUMBER },
    confidence_percent: { type: Type.NUMBER },
    verdict: { type: Type.STRING, enum: ["AUTHENTIC", "MANIPULATED"] },
    visual_signals: { type: Type.ARRAY, items: { type: Type.STRING } },
    audio_signals: { type: Type.ARRAY, items: { type: Type.STRING } },
    explanation: { type: Type.ARRAY, items: { type: Type.STRING } },
    frame_analysis: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          timestamp: { type: Type.STRING },
          score: { type: Type.NUMBER },
          anomaly: { type: Type.BOOLEAN }
        },
        required: ["timestamp", "score", "anomaly"]
      }
    }
  },
  required: ["filename", "visual_score", "audio_score", "confidence_percent", "verdict", "visual_signals", "audio_signals", "explanation", "frame_analysis"]
};

export const analyzeMedia = async (file: File): Promise<AnalysisResult> => {
  try {
    const base64Data = await fileToBase64(file);
    const mimeType = file.type;
    const modelId = "gemini-3-pro-preview";

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          { text: `Analyze file: ${file.name}. Duration: approx 15s. Generate deepfake forensic graph data.` }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.2,
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from analysis engine");

    const result = JSON.parse(text) as AnalysisResult;
    result.filename = file.name;
    return result;

  } catch (error) {
    console.error("Analysis Failed:", error);
    throw error;
  }
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      } else {
        reject(new Error("Failed to convert file to base64"));
      }
    };
    reader.onerror = error => reject(error);
  });
};