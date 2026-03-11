import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { DiagnosisResponse } from '@workspace/api-client-react/src/generated/api.schemas';

interface DiagnosisContextType {
  diagnosisResult: DiagnosisResponse | null;
  setDiagnosisResult: (result: DiagnosisResponse | null) => void;
  disclaimerAccepted: boolean;
  setDisclaimerAccepted: (accepted: boolean) => void;
  clearSession: () => void;
}

const DiagnosisContext = createContext<DiagnosisContextType | undefined>(undefined);

export function DiagnosisProvider({ children }: { children: ReactNode }) {
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResponse | null>(null);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);

  const clearSession = () => {
    setDiagnosisResult(null);
    setDisclaimerAccepted(false);
  };

  return (
    <DiagnosisContext.Provider 
      value={{ 
        diagnosisResult, 
        setDiagnosisResult, 
        disclaimerAccepted, 
        setDisclaimerAccepted,
        clearSession
      }}
    >
      {children}
    </DiagnosisContext.Provider>
  );
}

export function useDiagnosisSession() {
  const context = useContext(DiagnosisContext);
  if (context === undefined) {
    throw new Error('useDiagnosisSession must be used within a DiagnosisProvider');
  }
  return context;
}
