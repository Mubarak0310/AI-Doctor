import Groq from "groq-sdk";
import { DISEASES, getAllSymptoms } from "./diseaseData.js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export interface PredictionResult {
  disease: string;
  probability: number;
  severity: "low" | "moderate" | "high" | "critical";
  description: string;
  medications: string[];
  requiresProfessional: boolean;
  precautionaryAdvice: string[];
}

const DISEASE_NAMES = DISEASES.map(d => d.name);

const SYSTEM_PROMPT = `You are an expert medical AI assistant trained on clinical data. Given a patient's symptoms and health parameters, you analyze them and return a structured JSON response with probability-ranked disease predictions.

IMPORTANT RULES:
1. Always return valid JSON only — no markdown, no explanation outside JSON.
2. Rank diseases by probability (highest first).
3. Be medically accurate and evidence-based.
4. Always include a medical disclaimer.
5. For critical conditions (appendicitis, heart attack, stroke), set requiresProfessional: true and severity: "critical".
6. Probabilities across all predictions must sum to approximately 1.0.
7. Return between 3 and 5 predictions.

You have knowledge of these diseases among others: ${DISEASE_NAMES.join(", ")}.

Response format (JSON only):
{
  "predictions": [
    {
      "disease": "Disease Name",
      "probability": 0.45,
      "severity": "moderate",
      "description": "Brief clinical description of the condition.",
      "medications": ["Medication 1", "Medication 2"],
      "requiresProfessional": true,
      "precautionaryAdvice": ["Advice 1", "Advice 2", "Advice 3"]
    }
  ]
}`;

function buildUserPrompt(
  symptoms: string[],
  age?: number,
  gender?: string,
  bloodPressure?: string,
  symptomText?: string
): string {
  const parts: string[] = [];

  if (symptoms.length > 0) {
    parts.push(`Reported symptoms: ${symptoms.join(", ")}`);
  }
  if (symptomText) {
    parts.push(`Patient's own description: "${symptomText}"`);
  }
  if (age !== undefined) parts.push(`Age: ${age} years old`);
  if (gender) parts.push(`Biological gender: ${gender}`);
  if (bloodPressure) parts.push(`Blood pressure status: ${bloodPressure}`);

  return `Analyze these patient details and return a JSON disease prediction:\n\n${parts.join("\n")}`;
}

function fallbackPredictions(symptoms: string[]): PredictionResult[] {
  const lower = symptoms.map(s => s.toLowerCase());
  const results: PredictionResult[] = [];

  for (const disease of DISEASES) {
    let matchCount = 0;
    for (const ds of disease.symptoms) {
      if (lower.some(s => s.includes(ds) || ds.includes(s))) matchCount++;
    }
    if (matchCount > 0) {
      results.push({
        disease: disease.name,
        probability: matchCount / disease.symptoms.length,
        severity: disease.severity,
        description: disease.description,
        medications: disease.medications,
        requiresProfessional: disease.requiresProfessional,
        precautionaryAdvice: disease.precautionaryAdvice,
      });
    }
  }

  results.sort((a, b) => b.probability - a.probability);
  const top = results.slice(0, 5);
  const total = top.reduce((s, r) => s + r.probability, 0) || 1;
  return top.map(r => ({ ...r, probability: Math.round((r.probability / total) * 100) / 100 }));
}

export async function predictDiseases(
  symptoms: string[],
  age?: number,
  gender?: string,
  bloodPressure?: string,
  symptomText?: string
): Promise<PredictionResult[]> {
  if (!process.env.GROQ_API_KEY) {
    console.warn("GROQ_API_KEY not set — using rule-based fallback");
    return fallbackPredictions(symptoms);
  }

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(symptoms, age, gender, bloodPressure, symptomText) },
      ],
      temperature: 0.3,
      max_tokens: 1500,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    const parsed = JSON.parse(raw);
    const predictions: PredictionResult[] = parsed.predictions ?? [];

    if (!Array.isArray(predictions) || predictions.length === 0) {
      throw new Error("Empty predictions from LLM");
    }

    return predictions.map((p: any) => ({
      disease: String(p.disease ?? "Unknown"),
      probability: Math.min(1, Math.max(0, Number(p.probability ?? 0))),
      severity: (["low", "moderate", "high", "critical"].includes(p.severity) ? p.severity : "moderate") as PredictionResult["severity"],
      description: String(p.description ?? ""),
      medications: Array.isArray(p.medications) ? p.medications.map(String) : [],
      requiresProfessional: Boolean(p.requiresProfessional),
      precautionaryAdvice: Array.isArray(p.precautionaryAdvice) ? p.precautionaryAdvice.map(String) : [],
    }));
  } catch (err: unknown) {
    console.error("Groq prediction failed, using fallback:", err instanceof Error ? err.message : String(err));
    return fallbackPredictions(symptoms);
  }
}
