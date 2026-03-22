import { Router, type IRouter } from "express";
import { randomUUID } from "crypto";
import { PredictDiseaseBody, PredictDiseaseResponse, ListSymptomsResponse, GenerateReportBody, GenerateReportResponse } from "@workspace/api-zod";
import { predictDiseases } from "../lib/predictor.js";
import { getAllSymptoms, SYMPTOM_CATEGORIES } from "../lib/diseaseData.js";
import { generateHtmlReport } from "../lib/reportGenerator.js";
import { db } from "@workspace/db";
import { diagnosesTable } from "@workspace/db/schema";

const router: IRouter = Router();

const MEDICAL_DISCLAIMER = `IMPORTANT MEDICAL DISCLAIMER: The information provided by AI Doctor is for educational and informational purposes only. It is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay seeking it because of information provided by this tool. If you think you may have a medical emergency, call your doctor or 911 immediately. AI Doctor does not recommend or endorse any specific tests, physicians, products, procedures, opinions, or other information. Reliance on any information provided by AI Doctor is solely at your own risk.`;

router.get("/symptoms", (_req, res) => {
  const data = ListSymptomsResponse.parse({
    symptoms: getAllSymptoms(),
    categories: SYMPTOM_CATEGORIES
  });
  res.json(data);
});

router.post("/predict", async (req, res) => {
  try {
    const body = PredictDiseaseBody.parse(req.body);
    const diagnosisId = `DX-${randomUUID().split("-")[0].toUpperCase()}-${Date.now()}`;

    const predictions = await predictDiseases(
      body.symptoms,
      body.age,
      body.gender,
      body.bloodPressure,
      body.symptomText
    );

    if (predictions.length === 0) {
      res.status(400).json({
        error: "insufficient_symptoms",
        message: "Please provide more specific symptoms for an accurate assessment."
      });
      return;
    }

    const topDiagnosis = predictions[0];
    const matchedSymptoms = body.symptoms;
    const timestamp = new Date();

    try {
      await db.insert(diagnosesTable).values({
        diagnosisId,
        symptoms: body.symptoms,
        age: body.age,
        gender: body.gender,
        bloodPressure: body.bloodPressure,
        symptomText: body.symptomText,
        predictions: predictions as object[]
      });
    } catch (dbErr: unknown) {
      console.error("DB insert failed (non-fatal):", String(dbErr));
    }

    const data = PredictDiseaseResponse.parse({
      diagnosisId,
      predictions,
      topDiagnosis,
      matchedSymptoms,
      timestamp,
      disclaimer: MEDICAL_DISCLAIMER
    });

    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("Prediction error:", msg);
    res.status(400).json({
      error: "invalid_request",
      message: "Invalid request data. Please check your inputs."
    });
  }
});

router.post("/report", async (req, res) => {
  try {
    const body = GenerateReportBody.parse(req.body);
    const reportId = `RPT-${randomUUID().split("-")[0].toUpperCase()}`;

    const html = generateHtmlReport(
      body.diagnosisId,
      body.symptoms,
      body.predictions as any[],
      body.timestamp,
      body.age,
      body.gender,
      body.patientName
    );

    const pdfBase64 = Buffer.from(html).toString("base64");
    const filename = `AI-Doctor-Report-${body.diagnosisId}.html`;

    const data = GenerateReportResponse.parse({
      reportId,
      pdfBase64,
      filename
    });

    res.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("Report error:", msg);
    res.status(400).json({
      error: "report_generation_failed",
      message: "Failed to generate report. Please try again."
    });
  }
});

export default router;
