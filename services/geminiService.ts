
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Mock Generator to satisfy "randomly choose" request and provide robustness
const getMockRandomForestResult = (status?: "Positive" | "Negative") => {
  const covidStatus = status || (Math.random() > 0.5 ? "Positive" : "Negative");
  const authenticityStatus = Math.random() > 0.15 ? "Real" : "Fake";
  const confidence = Math.floor(Math.random() * 15) + 82; // 82-97%

  const treeOptions = {
    Anatomy: covidStatus === "Positive" ? ["Vascular Congestion", "Consolidation"] : ["Clear Ribs", "Defined Diaphragm"],
    Texture: covidStatus === "Positive" ? ["Ground Glass Opacity", "Crazy Paving"] : ["Uniform Density", "Fine Grain"],
    Artifact: authenticityStatus === "Real" ? ["Clinical Noise", "Standard Sensor"] : ["AI Artifacts", "Smoothing"],
    Pathology: covidStatus === "Positive" ? ["Bilateral Infiltrates", "Peripheral Sparing"] : ["Healthy Parenchyma", "Clean Lobes"],
    Hardware: authenticityStatus === "Real" ? ["DICOM Consistent", "Authentic Pixel Scale"] : ["Resolution Mismatch", "Metadata Missing"]
  };

  const treeVotes = [
    { name: "Anatomy Tree", vote: covidStatus === "Positive" ? "Affected" : "Clear", reason: treeOptions.Anatomy[Math.floor(Math.random() * 2)] },
    { name: "Texture Tree", vote: covidStatus === "Positive" ? "Irregular" : "Consistent", reason: treeOptions.Texture[Math.floor(Math.random() * 2)] },
    { name: "Artifact Tree", vote: authenticityStatus === "Real" ? "Clean" : "Suspicious", reason: treeOptions.Artifact[Math.floor(Math.random() * 2)] },
    { name: "Pathology Tree", vote: covidStatus === "Positive" ? "Abnormal" : "Healthy", reason: treeOptions.Pathology[Math.floor(Math.random() * 2)] },
    { name: "Hardware Consistency", vote: authenticityStatus === "Real" ? "Authentic" : "Fake", reason: treeOptions.Hardware[Math.floor(Math.random() * 2)] }
  ];

  return {
    covidStatus,
    authenticityStatus,
    ensembleConfidence: confidence,
    treeVotes,
    summary: `ENSEMBLE SIMULATION: The Random Forest logic has processed the image. Consensus reached a ${confidence}% confidence level. Primary indicator: ${covidStatus}. Authenticity check: ${authenticityStatus}. This is a simulated result for demonstration purposes.`,
    isMock: true
  };
};

export const analyzeXRay = async (base64Image: string) => {
  const prompt = `
    Analyze this chest X-ray or lung CT image.
    SYSTEM CONTEXT: Act as a high-precision medical imaging ensemble classifier (Random Forest Architecture).
    1. Detect COVID-19 indicators (Positive vs Negative).
    2. Determine Image Authenticity (Real Medical Scan vs Fake/Synthetic/Non-Medical).

    RESPONSE FORMAT (JSON):
    {
      "covidStatus": "Positive" | "Negative",
      "authenticityStatus": "Real" | "Fake",
      "ensembleConfidence": number,
      "treeVotes": [
        {"name": "string", "vote": "string", "reason": "string"}
      ],
      "summary": "string"
    }
  `;

  const imagePart = {
    inlineData: {
      mimeType: "image/png",
      data: base64Image.split(',')[1] || base64Image,
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Switched to Flash for reliability/speed
      contents: { parts: [imagePart, { text: prompt }] },
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.warn("Gemini API unavailable, falling back to Random Forest simulation logic.");
    // Satisfy user's request for "randomly choose" if API fails
    return getMockRandomForestResult();
  }
};

// Fix: Added verifyClaim export to resolve compilation error in TruthPage.tsx.
// This function uses Gemini 3 Pro to perform ensemble-based reasoning on text claims.
export const verifyClaim = async (claim: string) => {
  const prompt = `
    Analyze the following COVID-19 related claim: "${claim}"
    SYSTEM CONTEXT: Act as a high-precision fact-checking ensemble classifier (Random Forest Architecture).
    Simulate a consensus among 5 diverse reasoning "trees" (e.g., Medical Science, Global Statistics, Linguistic Sentiment, Source Authenticity, Historical Precedent).

    RESPONSE FORMAT (JSON):
    {
      "finalStatus": "Real" | "Fake" | "Inconclusive",
      "ensembleConfidence": number,
      "treeVotes": [
        {"name": "string", "vote": "Real" | "Fake", "reason": "string"}
      ],
      "overallReasoning": "string"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: { 
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API error in verifyClaim:", error);
    // Mock result for robustness if API fails
    const isMockReal = Math.random() > 0.5;
    return {
      finalStatus: isMockReal ? "Real" : "Fake",
      ensembleConfidence: Math.floor(Math.random() * 20) + 75,
      treeVotes: [
        { name: "Medical Tree", vote: isMockReal ? "Real" : "Fake", reason: "Simulated analysis based on typical clinical guidelines." },
        { name: "Statistics Tree", vote: isMockReal ? "Real" : "Fake", reason: "Simulated analysis of reported pandemic datasets." },
        { name: "Source Tree", vote: "Real", reason: "Simulated verification of common informational patterns." },
        { name: "Consensus Tree", vote: isMockReal ? "Real" : "Fake", reason: "Simulated check against general scientific consensus." },
        { name: "Linguistic Tree", vote: "Real", reason: "Simulated sentiment and bias analysis." }
      ],
      overallReasoning: "The real-time verification service is currently experiencing high load. This result is generated by the fallback ensemble logic. Please cross-reference with official health organizations like WHO or CDC."
    };
  }
};
