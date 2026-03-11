import { DISEASES, getAllSymptoms, type Disease } from "./diseaseData.js";

export interface PredictionResult {
  disease: string;
  probability: number;
  severity: "low" | "moderate" | "high" | "critical";
  description: string;
  medications: string[];
  requiresProfessional: boolean;
  precautionaryAdvice: string[];
}

function normalizeSymptom(symptom: string): string {
  return symptom.toLowerCase().trim().replace(/[^a-z\s]/g, "");
}

function symptomMatchScore(inputSymptoms: string[], diseaseSymptoms: string[]): number {
  const normalizedInput = inputSymptoms.map(normalizeSymptom);
  const normalizedDisease = diseaseSymptoms.map(normalizeSymptom);

  let matchCount = 0;
  let partialCount = 0;

  for (const input of normalizedInput) {
    for (const disease of normalizedDisease) {
      if (disease === input) {
        matchCount++;
        break;
      } else if (disease.includes(input) || input.includes(disease)) {
        partialCount += 0.5;
        break;
      } else {
        const inputWords = input.split(" ");
        const diseaseWords = disease.split(" ");
        const sharedWords = inputWords.filter(w => diseaseWords.includes(w) && w.length > 3);
        if (sharedWords.length > 0) {
          partialCount += 0.3 * sharedWords.length;
          break;
        }
      }
    }
  }

  const totalMatches = matchCount + partialCount;
  const coverage = totalMatches / diseaseSymptoms.length;
  const specificity = totalMatches / Math.max(inputSymptoms.length, 1);

  return (coverage * 0.6 + specificity * 0.4);
}

function applyHealthParameters(
  score: number,
  disease: Disease,
  age?: number,
  gender?: string,
  bloodPressure?: string
): number {
  let adjusted = score;

  if (bloodPressure === "high" && disease.name === "Hypertension") {
    adjusted *= 1.4;
  }
  if (bloodPressure === "high" && (disease.name === "Migraine" || disease.name === "Pneumonia")) {
    adjusted *= 1.1;
  }

  if (age !== undefined) {
    if (age > 60) {
      if (disease.name === "Pneumonia" || disease.name === "Influenza (Flu)") adjusted *= 1.2;
      if (disease.name === "Diabetes (Type 2)" || disease.name === "Hypertension") adjusted *= 1.15;
    }
    if (age < 18) {
      if (disease.name === "Common Cold" || disease.name === "Allergic Rhinitis") adjusted *= 1.1;
      if (disease.name === "Hypertension" || disease.name === "Diabetes (Type 2)") adjusted *= 0.8;
    }
  }

  if (gender === "female") {
    if (disease.name === "Urinary Tract Infection (UTI)") adjusted *= 1.3;
    if (disease.name === "Anemia") adjusted *= 1.15;
  }
  if (gender === "male") {
    if (disease.name === "Hypertension") adjusted *= 1.1;
  }

  return Math.min(adjusted, 0.97);
}

function scoreToSoftmax(scores: { disease: Disease; rawScore: number }[]): { disease: Disease; probability: number }[] {
  const exp = scores.map(s => ({ disease: s.disease, expScore: Math.exp(s.rawScore * 3) }));
  const total = exp.reduce((sum, e) => sum + e.expScore, 0);
  return exp.map(e => ({
    disease: e.disease,
    probability: e.expScore / total
  }));
}

export function predictDiseases(
  symptoms: string[],
  age?: number,
  gender?: string,
  bloodPressure?: string,
  symptomText?: string
): PredictionResult[] {
  let allSymptoms = [...symptoms];

  if (symptomText) {
    const knownSymptoms = getAllSymptoms();
    for (const known of knownSymptoms) {
      const knownNorm = normalizeSymptom(known);
      const textNorm = symptomText.toLowerCase();
      if (textNorm.includes(knownNorm) && !allSymptoms.includes(known)) {
        allSymptoms.push(known);
      }
    }
  }

  if (allSymptoms.length === 0) {
    return [];
  }

  const rawScores = DISEASES.map(disease => ({
    disease,
    rawScore: symptomMatchScore(allSymptoms, disease.symptoms)
  }));

  const filtered = rawScores.filter(s => s.rawScore > 0.05);

  const adjusted = filtered.map(s => ({
    disease: s.disease,
    rawScore: applyHealthParameters(s.rawScore, s.disease, age, gender, bloodPressure)
  }));

  if (adjusted.length === 0) {
    const top3 = rawScores.sort((a, b) => b.rawScore - a.rawScore).slice(0, 3);
    const withProb = scoreToSoftmax(top3);
    return withProb.map(r => ({
      disease: r.disease.name,
      probability: Math.round(r.probability * 100) / 100,
      severity: r.disease.severity,
      description: r.disease.description,
      medications: r.disease.medications,
      requiresProfessional: r.disease.requiresProfessional,
      precautionaryAdvice: r.disease.precautionaryAdvice
    }));
  }

  adjusted.sort((a, b) => b.rawScore - a.rawScore);
  const top5 = adjusted.slice(0, 5);

  const withProbabilities = scoreToSoftmax(top5);

  return withProbabilities.map(r => ({
    disease: r.disease.name,
    probability: Math.round(r.probability * 100) / 100,
    severity: r.disease.severity,
    description: r.disease.description,
    medications: r.disease.medications,
    requiresProfessional: r.disease.requiresProfessional,
    precautionaryAdvice: r.disease.precautionaryAdvice
  }));
}
