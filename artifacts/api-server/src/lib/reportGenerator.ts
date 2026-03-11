import type { PredictionResult } from "./predictor.js";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getSeverityColor(severity: string): string {
  switch (severity) {
    case "low": return "#16a34a";
    case "moderate": return "#d97706";
    case "high": return "#ea580c";
    case "critical": return "#dc2626";
    default: return "#6b7280";
  }
}

export function generateHtmlReport(
  diagnosisId: string,
  symptoms: string[],
  predictions: PredictionResult[],
  timestamp: string,
  age?: number,
  gender?: string,
  patientName?: string
): string {
  const topDiagnosis = predictions[0];
  const dateStr = new Date(timestamp).toLocaleString("en-US", {
    year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit"
  });

  const predictionsHtml = predictions.map((p, i) => `
    <div style="margin-bottom: 20px; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; ${i === 0 ? "border-left: 4px solid #2563eb; background: #eff6ff;" : ""}">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <h3 style="margin: 0; font-size: 16px; color: #1e293b;">${i + 1}. ${escapeHtml(p.disease)}</h3>
        <span style="font-size: 18px; font-weight: bold; color: ${i === 0 ? "#2563eb" : "#64748b"};">${Math.round(p.probability * 100)}% Match</span>
      </div>
      <div style="margin-bottom: 8px;">
        <span style="display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 600; background: ${getSeverityColor(p.severity)}22; color: ${getSeverityColor(p.severity)}; text-transform: uppercase;">
          ${escapeHtml(p.severity)} severity
        </span>
        ${p.requiresProfessional ? '<span style="display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 600; background: #fee2e2; color: #dc2626; margin-left: 8px;">⚠ Professional Consultation Required</span>' : ""}
      </div>
      <p style="color: #475569; font-size: 14px; margin: 0 0 12px 0;">${escapeHtml(p.description)}</p>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
        <div>
          <h4 style="font-size: 13px; color: #374151; margin: 0 0 4px 0;">Suggested Medications</h4>
          <ul style="margin: 0; padding-left: 16px; font-size: 13px; color: #6b7280;">
            ${p.medications.map(m => `<li>${escapeHtml(m)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4 style="font-size: 13px; color: #374151; margin: 0 0 4px 0;">Precautionary Advice</h4>
          <ul style="margin: 0; padding-left: 16px; font-size: 13px; color: #6b7280;">
            ${p.precautionaryAdvice.map(a => `<li>${escapeHtml(a)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Doctor Health Report - ${diagnosisId}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 0; padding: 0; color: #1e293b; }
    .page { max-width: 800px; margin: 0 auto; padding: 40px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 2px solid #2563eb; }
    .logo { font-size: 24px; font-weight: 800; color: #2563eb; }
    .logo span { color: #0f172a; }
    .disclaimer-box { background: #fff7ed; border: 1px solid #fdba74; border-radius: 8px; padding: 12px 16px; margin-bottom: 24px; }
    .disclaimer-box p { margin: 0; font-size: 12px; color: #92400e; }
    .patient-info { background: #f8fafc; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .patient-info table { width: 100%; border-collapse: collapse; }
    .patient-info td { padding: 4px 8px; font-size: 14px; }
    .patient-info td:first-child { color: #64748b; width: 140px; }
    .symptoms-list { background: #f0f9ff; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .symptoms-list h2 { margin: 0 0 12px 0; font-size: 15px; color: #0369a1; }
    .symptom-tag { display: inline-block; background: #bfdbfe; color: #1d4ed8; padding: 3px 10px; border-radius: 12px; font-size: 12px; margin: 2px; }
    .section-title { font-size: 18px; font-weight: 700; color: #0f172a; margin: 0 0 16px 0; padding-bottom: 8px; border-bottom: 1px solid #e2e8f0; }
    .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center; }
    @media print { body { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <div class="logo">AI <span>Doctor</span></div>
        <div style="font-size: 13px; color: #64748b; margin-top: 4px;">Virtual Health Assessment Report</div>
      </div>
      <div style="text-align: right; font-size: 13px; color: #64748b;">
        <div><strong>Report ID:</strong> ${escapeHtml(diagnosisId)}</div>
        <div><strong>Generated:</strong> ${dateStr}</div>
      </div>
    </div>

    <div class="disclaimer-box">
      <p><strong>⚕ Medical Disclaimer:</strong> This report is generated by an AI system for informational purposes only and does NOT constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for any medical condition. In case of emergency, call 911 or go to the nearest emergency room immediately.</p>
    </div>

    <div class="patient-info">
      <h2 style="margin: 0 0 12px 0; font-size: 15px; color: #374151;">Patient Information</h2>
      <table>
        <tr><td>Patient Name:</td><td>${escapeHtml(patientName || "Not provided")}</td></tr>
        <tr><td>Age:</td><td>${age !== undefined ? age + " years" : "Not provided"}</td></tr>
        <tr><td>Gender:</td><td>${gender ? escapeHtml(gender.charAt(0).toUpperCase() + gender.slice(1)) : "Not provided"}</td></tr>
        <tr><td>Assessment Date:</td><td>${dateStr}</td></tr>
      </table>
    </div>

    <div class="symptoms-list">
      <h2>Reported Symptoms (${symptoms.length})</h2>
      ${symptoms.map(s => `<span class="symptom-tag">${escapeHtml(s)}</span>`).join("")}
    </div>

    ${topDiagnosis ? `
    <div style="margin-bottom: 24px; padding: 20px; background: #eff6ff; border: 2px solid #2563eb; border-radius: 12px;">
      <div style="font-size: 12px; font-weight: 600; color: #2563eb; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">Top Diagnosis</div>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h2 style="margin: 0; font-size: 22px; color: #1e3a8a;">${escapeHtml(topDiagnosis.disease)}</h2>
          <p style="margin: 4px 0 0 0; color: #3b82f6; font-size: 14px;">${escapeHtml(topDiagnosis.description)}</p>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 36px; font-weight: 800; color: #2563eb;">${Math.round(topDiagnosis.probability * 100)}%</div>
          <div style="font-size: 12px; color: #3b82f6;">Match Score</div>
        </div>
      </div>
    </div>
    ` : ""}

    <h2 class="section-title">All Possible Diagnoses</h2>
    ${predictionsHtml}

    <div class="footer">
      <p>This document was generated by AI Doctor — an AI-powered health assessment tool. All suggestions are preliminary and educational only.<br>
      Report ID: ${escapeHtml(diagnosisId)} | Generated: ${dateStr}</p>
    </div>
  </div>
</body>
</html>`;
}
