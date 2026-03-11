export interface Disease {
  name: string;
  symptoms: string[];
  severity: "low" | "moderate" | "high" | "critical";
  description: string;
  medications: string[];
  requiresProfessional: boolean;
  precautionaryAdvice: string[];
}

export const DISEASES: Disease[] = [
  {
    name: "Common Cold",
    symptoms: ["runny nose", "sneezing", "sore throat", "cough", "mild fever", "congestion", "headache", "fatigue"],
    severity: "low",
    description: "A viral infection of the upper respiratory tract caused by rhinoviruses.",
    medications: ["Acetaminophen (Tylenol)", "Ibuprofen", "Decongestants", "Antihistamines", "Cough suppressants"],
    requiresProfessional: false,
    precautionaryAdvice: [
      "Rest and stay hydrated",
      "Wash hands frequently",
      "Avoid contact with others to prevent spread",
      "Use a humidifier",
      "Gargle with warm salt water for sore throat"
    ]
  },
  {
    name: "Influenza (Flu)",
    symptoms: ["high fever", "body aches", "fatigue", "chills", "cough", "headache", "sore throat", "runny nose", "muscle pain"],
    severity: "moderate",
    description: "A contagious respiratory illness caused by influenza viruses affecting the nose, throat, and lungs.",
    medications: ["Oseltamivir (Tamiflu)", "Zanamivir (Relenza)", "Acetaminophen", "Ibuprofen", "Plenty of fluids"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Stay home and rest",
      "Drink plenty of fluids",
      "Get antiviral treatment within 48 hours",
      "Annual flu vaccination recommended",
      "Avoid contact with high-risk individuals"
    ]
  },
  {
    name: "Pneumonia",
    symptoms: ["chest pain", "cough", "fever", "difficulty breathing", "fatigue", "chills", "sweating", "shortness of breath", "rapid breathing"],
    severity: "high",
    description: "An infection that inflames air sacs in one or both lungs, which may fill with fluid.",
    medications: ["Antibiotics (amoxicillin, azithromycin)", "Antiviral medications", "Antipyretics", "Cough medicine", "Oxygen therapy"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Seek immediate medical attention",
      "Complete the full course of antibiotics",
      "Get plenty of rest",
      "Stay well hydrated",
      "Consider pneumonia vaccination"
    ]
  },
  {
    name: "Gastroenteritis",
    symptoms: ["nausea", "vomiting", "diarrhea", "stomach cramps", "abdominal pain", "fever", "headache", "muscle aches"],
    severity: "moderate",
    description: "Inflammation of the stomach and intestines, typically resulting from viral or bacterial infection.",
    medications: ["Oral rehydration solutions", "Anti-diarrheal medications", "Antiemetics", "Probiotics", "Electrolyte drinks"],
    requiresProfessional: false,
    precautionaryAdvice: [
      "Stay hydrated with clear fluids",
      "Follow the BRAT diet (bananas, rice, applesauce, toast)",
      "Wash hands thoroughly",
      "Avoid dairy and fatty foods",
      "Seek care if symptoms persist more than 3 days"
    ]
  },
  {
    name: "Hypertension",
    symptoms: ["headache", "dizziness", "blurred vision", "chest pain", "shortness of breath", "nosebleed", "palpitations"],
    severity: "high",
    description: "High blood pressure — a long-term medical condition where the blood pressure in the arteries is persistently elevated.",
    medications: ["ACE inhibitors", "Beta-blockers", "Calcium channel blockers", "Diuretics", "ARBs"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Monitor blood pressure regularly",
      "Reduce sodium in diet",
      "Exercise regularly (30 min/day)",
      "Limit alcohol consumption",
      "Manage stress through relaxation techniques"
    ]
  },
  {
    name: "Diabetes (Type 2)",
    symptoms: ["frequent urination", "excessive thirst", "fatigue", "blurred vision", "slow healing wounds", "frequent infections", "tingling hands", "unexplained weight loss"],
    severity: "high",
    description: "A chronic condition affecting how the body processes blood sugar (glucose).",
    medications: ["Metformin", "Insulin (various types)", "Sulfonylureas", "DPP-4 inhibitors", "SGLT2 inhibitors"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Monitor blood sugar levels daily",
      "Follow a low-sugar, balanced diet",
      "Exercise regularly",
      "Take medications as prescribed",
      "Schedule regular eye and foot exams"
    ]
  },
  {
    name: "Anxiety Disorder",
    symptoms: ["excessive worry", "restlessness", "fatigue", "difficulty concentrating", "irritability", "muscle tension", "sleep problems", "rapid heartbeat", "sweating"],
    severity: "moderate",
    description: "A mental health disorder characterized by persistent, excessive worry and fear.",
    medications: ["SSRIs (sertraline, fluoxetine)", "SNRIs (venlafaxine)", "Buspirone", "Benzodiazepines (short-term)", "Beta-blockers"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Practice mindfulness and deep breathing",
      "Regular physical exercise",
      "Limit caffeine and alcohol",
      "Get adequate sleep",
      "Consider cognitive-behavioral therapy (CBT)"
    ]
  },
  {
    name: "Migraine",
    symptoms: ["severe headache", "throbbing pain", "nausea", "vomiting", "light sensitivity", "sound sensitivity", "vision changes", "dizziness"],
    severity: "moderate",
    description: "A neurological condition causing intense, debilitating headaches often accompanied by nausea and sensitivity to light.",
    medications: ["Triptans (sumatriptan)", "Ibuprofen", "Acetaminophen", "Anti-nausea medications", "Ergotamines"],
    requiresProfessional: false,
    precautionaryAdvice: [
      "Rest in a dark, quiet room",
      "Apply cold or warm compresses",
      "Stay hydrated",
      "Keep a migraine diary to identify triggers",
      "Avoid known triggers (certain foods, stress, lack of sleep)"
    ]
  },
  {
    name: "Urinary Tract Infection (UTI)",
    symptoms: ["burning urination", "frequent urination", "cloudy urine", "strong urine odor", "pelvic pain", "lower back pain", "fever", "blood in urine"],
    severity: "moderate",
    description: "An infection in any part of the urinary system — kidneys, ureters, bladder, and urethra.",
    medications: ["Trimethoprim-sulfamethoxazole", "Fosfomycin", "Nitrofurantoin", "Ciprofloxacin", "Phenazopyridine (for pain relief)"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Drink plenty of water",
      "Complete the full antibiotic course",
      "Urinate frequently, don't hold it in",
      "Wipe front to back after using the bathroom",
      "Avoid irritating feminine products"
    ]
  },
  {
    name: "Allergic Rhinitis",
    symptoms: ["sneezing", "runny nose", "itchy eyes", "nasal congestion", "watery eyes", "itchy nose", "post-nasal drip", "cough"],
    severity: "low",
    description: "An allergic response causing cold-like symptoms such as runny nose, itchy eyes, congestion, and sneezing.",
    medications: ["Antihistamines (cetirizine, loratadine)", "Nasal corticosteroids", "Decongestants", "Leukotriene modifiers", "Allergy shots"],
    requiresProfessional: false,
    precautionaryAdvice: [
      "Identify and avoid allergen triggers",
      "Keep windows closed during high pollen days",
      "Use air purifiers",
      "Shower after being outdoors",
      "Monitor local pollen counts"
    ]
  },
  {
    name: "Anemia",
    symptoms: ["fatigue", "pale skin", "shortness of breath", "dizziness", "cold hands", "chest pain", "headache", "brittle nails", "irregular heartbeat"],
    severity: "moderate",
    description: "A condition where you lack enough healthy red blood cells to carry adequate oxygen to body tissues.",
    medications: ["Iron supplements", "Vitamin B12 supplements", "Folic acid", "Erythropoiesis-stimulating agents", "Blood transfusion (severe cases)"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Eat iron-rich foods (red meat, beans, leafy greens)",
      "Take vitamin C with iron to enhance absorption",
      "Avoid coffee/tea with meals (inhibit iron absorption)",
      "Regular blood count monitoring",
      "Consult a hematologist if severe"
    ]
  },
  {
    name: "Asthma",
    symptoms: ["shortness of breath", "wheezing", "chest tightness", "cough", "difficulty breathing", "breathlessness at night"],
    severity: "high",
    description: "A condition in which your airways narrow and swell and may produce extra mucus, making breathing difficult.",
    medications: ["Short-acting beta agonists (albuterol)", "Inhaled corticosteroids", "Long-acting beta agonists", "Leukotriene modifiers", "Biologics"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Always carry your rescue inhaler",
      "Identify and avoid asthma triggers",
      "Create an asthma action plan with your doctor",
      "Monitor peak flow regularly",
      "Ensure proper inhaler technique"
    ]
  },
  {
    name: "Appendicitis",
    symptoms: ["severe abdominal pain", "nausea", "vomiting", "fever", "loss of appetite", "pain around navel", "pain in lower right abdomen", "abdominal swelling"],
    severity: "critical",
    description: "Inflammation of the appendix — a medical emergency requiring immediate surgical treatment.",
    medications: ["Antibiotics (pre-surgery)", "Pain management", "IV fluids", "Surgical removal (appendectomy)"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "SEEK EMERGENCY MEDICAL CARE IMMEDIATELY",
      "Do not eat or drink anything",
      "Do not apply heat to abdomen",
      "Do not take laxatives or enemas",
      "Call emergency services or go to ER now"
    ]
  },
  {
    name: "Depression",
    symptoms: ["persistent sadness", "loss of interest", "fatigue", "sleep problems", "appetite changes", "difficulty concentrating", "feelings of worthlessness", "thoughts of death"],
    severity: "high",
    description: "A mood disorder that causes persistent feelings of sadness and loss of interest, affecting daily functioning.",
    medications: ["SSRIs (fluoxetine, sertraline)", "SNRIs (venlafaxine)", "Bupropion", "Tricyclic antidepressants", "Lithium (for bipolar)"],
    requiresProfessional: true,
    precautionaryAdvice: [
      "Seek professional mental health support",
      "Maintain regular sleep schedule",
      "Regular physical exercise",
      "Build a support network",
      "Avoid alcohol and drugs"
    ]
  },
  {
    name: "Conjunctivitis (Pink Eye)",
    symptoms: ["red eyes", "itchy eyes", "eye discharge", "watery eyes", "swollen eyelids", "blurred vision", "eye pain", "sensitivity to light"],
    severity: "low",
    description: "Inflammation or infection of the transparent membrane lining the eyelid and covering the white part of the eyeball.",
    medications: ["Antibiotic eye drops", "Antihistamine eye drops", "Lubricating eye drops", "Cold compresses"],
    requiresProfessional: false,
    precautionaryAdvice: [
      "Wash hands frequently",
      "Don't touch or rub eyes",
      "Don't share towels or pillowcases",
      "Replace contact lenses",
      "Clean discharge from eyes regularly"
    ]
  }
];

export const SYMPTOM_CATEGORIES: Record<string, string[]> = {
  "Respiratory": ["cough", "shortness of breath", "wheezing", "runny nose", "nasal congestion", "sneezing", "sore throat", "difficulty breathing", "chest tightness", "rapid breathing", "breathlessness at night"],
  "Neurological": ["headache", "severe headache", "dizziness", "vision changes", "blurred vision", "light sensitivity", "throbbing pain", "numbness", "tingling hands"],
  "Gastrointestinal": ["nausea", "vomiting", "diarrhea", "abdominal pain", "stomach cramps", "loss of appetite", "pain around navel", "pain in lower right abdomen", "abdominal swelling", "severe abdominal pain"],
  "General": ["fever", "high fever", "mild fever", "fatigue", "chills", "sweating", "body aches", "muscle pain", "muscle aches", "weight loss", "unexplained weight loss"],
  "Cardiovascular": ["chest pain", "palpitations", "rapid heartbeat", "irregular heartbeat", "shortness of breath", "nosebleed"],
  "Musculoskeletal": ["body aches", "muscle tension", "joint pain", "back pain", "lower back pain", "muscle aches"],
  "Skin": ["pale skin", "cold hands", "brittle nails", "slow healing wounds", "rash"],
  "Urinary": ["frequent urination", "burning urination", "cloudy urine", "strong urine odor", "blood in urine", "pelvic pain"],
  "Eyes": ["itchy eyes", "red eyes", "watery eyes", "eye discharge", "swollen eyelids", "eye pain", "sensitivity to light"],
  "Mental Health": ["excessive worry", "restlessness", "difficulty concentrating", "irritability", "sleep problems", "persistent sadness", "loss of interest", "feelings of worthlessness", "thoughts of death", "anxiety"],
  "Metabolic": ["excessive thirst", "frequent infections", "frequent urination", "fatigue", "blurred vision"],
  "Allergic": ["sneezing", "runny nose", "itchy eyes", "itchy nose", "watery eyes", "post-nasal drip", "congestion"]
};

export function getAllSymptoms(): string[] {
  const symptoms = new Set<string>();
  DISEASES.forEach(d => d.symptoms.forEach(s => symptoms.add(s)));
  Object.values(SYMPTOM_CATEGORIES).flat().forEach(s => symptoms.add(s));
  return Array.from(symptoms).sort();
}
