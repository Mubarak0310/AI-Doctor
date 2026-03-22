import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { 
  Download, 
  ArrowLeft, 
  ShieldAlert, 
  Pill, 
  ActivitySquare, 
  AlertCircle,
  FileCheck2,
  Stethoscope
} from 'lucide-react';
import { useDiagnosisSession } from '@/context/DiagnosisContext';
import { useGenerateReport } from '@workspace/api-client-react/src/generated/api';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { SeverityBadge } from '@/components/SeverityBadge';
import { DisclaimerModal } from '@/components/DisclaimerModal';
import { useToast } from '@/hooks/use-toast';

export default function Results() {
  const [, setLocation] = useLocation();
  const { diagnosisResult, disclaimerAccepted, clearSession } = useDiagnosisSession();
  const { toast } = useToast();
  const generateReportMutation = useGenerateReport();

  // Redirect if no results
  useEffect(() => {
    if (!diagnosisResult) {
      setLocation('/');
    }
  }, [diagnosisResult, setLocation]);

  if (!diagnosisResult) return null;

  const topMatch = diagnosisResult.topDiagnosis;
  const otherMatches = diagnosisResult.predictions.filter(p => p.disease !== topMatch.disease).slice(0, 4);

  const handleDownloadReport = async () => {
    try {
      const response = await generateReportMutation.mutateAsync({
        data: {
          diagnosisId: diagnosisResult.diagnosisId,
          predictions: diagnosisResult.predictions,
          symptoms: diagnosisResult.matchedSymptoms,
          timestamp: diagnosisResult.timestamp
        }
      });

      // Handle base64 HTML report download
      const htmlContent = atob(response.pdfBase64);
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = response.filename || `Health_Report_${diagnosisResult.diagnosisId}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Report Downloaded",
        description: "Your health report has been saved to your device.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Could not generate the PDF report.",
        variant: "destructive"
      });
    }
  };

  const handleStartOver = () => {
    clearSession();
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-transparent pb-20">
      {/* Disclaimer Modal blocks view until accepted */}
      <DisclaimerModal />

      {/* Main Content - Only visible if disclaimer accepted (though modal overlays, blurring might be nice, but simple render logic is safer) */}
      <div className={disclaimerAccepted ? "opacity-100 transition-opacity duration-1000" : "opacity-0 blur-sm pointer-events-none"}>
        
        {/* Header */}
        <header className="fixed top-0 w-full z-50 glass border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground pl-0 font-bold" onClick={handleStartOver}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              New Analysis
            </Button>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Stethoscope className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-black text-xl tracking-tighter gradient-text hidden sm:block">
                DIAGNOSIS REPORT
              </span>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest opacity-40">
              ID: {diagnosisResult.diagnosisId.substring(0,8)}
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 space-y-8 pb-24">
          
          {/* Top Level Warnings */}
          {topMatch.requiresProfessional && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 backdrop-blur-md border border-red-500/20 rounded-[2rem] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 shadow-xl"
            >
              <div className="p-4 bg-red-500/20 rounded-2xl shrink-0">
                <ShieldAlert className="w-8 h-8 text-red-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-red-500 font-black text-xl uppercase tracking-tight">Clinical Alert: Professional Consultation Required</h3>
                <p className="text-red-500/80 text-sm mt-1 font-medium">
                  The analyzed symptoms indicate a potentially serious condition. Please seek medical attention from a qualified healthcare provider immediately.
                </p>
              </div>
            </motion.div>
          )}

          {/* Top Match Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
            className="glass rounded-[3rem] shadow-2xl overflow-hidden border-white/20"
          >
            <div className="bg-gradient-to-br from-primary/10 via-transparent to-transparent p-8 sm:p-12 border-b border-white/10">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase">Primary Match</span>
                    <SeverityBadge severity={topMatch.severity} />
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900">
                    {topMatch.disease.replace(/_/g, ' ')}
                  </h1>
                  <p className="text-slate-600 mt-3 text-lg leading-relaxed max-w-2xl">
                    {topMatch.description}
                  </p>
                </div>
                
                <div className="shrink-0 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center min-w-[160px]">
                  <span className="text-4xl font-display font-bold text-primary">
                    {(topMatch.probability * 100).toFixed(0)}%
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-40 mt-1">Match Accuracy</span>
                  <Progress value={topMatch.probability * 100} className="h-2 w-full mt-4 bg-primary/20" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
              
              {/* Medications */}
              <div className="p-6 sm:p-8">
                <h4 className="flex items-center gap-2 text-lg font-display font-semibold text-slate-800 mb-4">
                  <Pill className="w-5 h-5 text-indigo-500" />
                  Suggested Medications
                </h4>
                {topMatch.medications && topMatch.medications.length > 0 ? (
                  <ul className="space-y-3">
                    {topMatch.medications.map((med, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                        <span>{med}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-500 italic">No specific medications suggested. Consult a doctor.</p>
                )}
              </div>

              {/* Precautionary Advice */}
              <div className="p-6 sm:p-8">
                <h4 className="flex items-center gap-2 text-lg font-display font-semibold text-slate-800 mb-4">
                  <ActivitySquare className="w-5 h-5 text-emerald-500" />
                  Precautionary Advice
                </h4>
                {topMatch.precautionaryAdvice && topMatch.precautionaryAdvice.length > 0 ? (
                  <ul className="space-y-3">
                    {topMatch.precautionaryAdvice.map((adv, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-500 italic">Rest and monitor symptoms.</p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Action Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-between items-center p-8 glass rounded-[2rem] shadow-xl"
          >
            <div className="text-xs font-bold uppercase tracking-widest opacity-50 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4" />
              Generated {format(new Date(diagnosisResult.timestamp), "MMM d, yyyy")}
            </div>
            <Button 
              onClick={handleDownloadReport} 
              disabled={generateReportMutation.isPending}
              className="w-full sm:w-auto px-6 shadow-md hover:shadow-lg"
            >
              {generateReportMutation.isPending ? "Generating..." : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF Report
                </>
              )}
            </Button>
          </motion.div>

          {/* Other Possibilities */}
          {otherMatches.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <h3 className="text-xl font-display font-bold text-slate-800 mb-4 px-2 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-slate-400" />
                Other Possible Diagnoses
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {otherMatches.map((match, idx) => (
                  <div key={idx} className="glass p-6 rounded-3xl border-white/10 hover:shadow-primary/5 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="font-bold text-lg">{match.disease.replace(/_/g, ' ')}</h4>
                      <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-md">
                        {(match.probability * 100).toFixed(0)}%
                      </span>
                    </div>
                    <SeverityBadge severity={match.severity} className="mb-3" />
                    <p className="text-sm text-slate-600 line-clamp-2">{match.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </main>
      </div>
    </div>
  );
}
