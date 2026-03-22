import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Activity, Stethoscope, ArrowRight, User, HeartPulse, FileText, ShieldCheck, Zap } from 'lucide-react';
import { useListSymptoms, usePredictDisease } from '@workspace/api-client-react/src/generated/api';
import { DiagnosisRequestGender, DiagnosisRequestBloodPressure } from '@workspace/api-client-react/src/generated/api.schemas';
import { useDiagnosisSession } from '@/context/DiagnosisContext';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MultiSelect } from '@/components/ui/multi-select';

export default function Analyze() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { setDiagnosisResult, setDisclaimerAccepted } = useDiagnosisSession();
  
  // Data Fetching
  const { data: symptomsData, isLoading: isLoadingSymptoms } = useListSymptoms();
  const predictMutation = usePredictDisease();

  // Form State
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<DiagnosisRequestGender | ''>('');
  const [bloodPressure, setBloodPressure] = useState<DiagnosisRequestBloodPressure | ''>('');
  const [symptomText, setSymptomText] = useState<string>('');

  // Prepare options for MultiSelect
  const symptomOptions = symptomsData?.symptoms.map(s => ({
    label: s.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    value: s
  })) || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedSymptoms.length === 0 && !symptomText.trim()) {
      toast({
        title: "Missing Information",
        description: "Please select at least one symptom or describe how you are feeling.",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await predictMutation.mutateAsync({
        data: {
          symptoms: selectedSymptoms,
          age: age ? parseInt(age) : undefined,
          gender: gender as DiagnosisRequestGender || undefined,
          bloodPressure: bloodPressure as DiagnosisRequestBloodPressure || undefined,
          symptomText: symptomText || undefined,
        }
      });
      
      // Reset disclaimer state for new session
      setDisclaimerAccepted(false);
      setDiagnosisResult(response);
      setLocation('/results');
      
    } catch (error: any) {
      console.error("Prediction error:", error);
      toast({
        title: "Analysis Failed",
        description: error.message || "We couldn't process your symptoms at this time.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-20">
      {/* Navigation / Header */}
      <header className="fixed top-0 w-full z-50 glass border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setLocation('/')}
          >
            <div className="p-2 bg-primary/10 rounded-xl">
              <Stethoscope className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-black text-xl tracking-tighter gradient-text">
              AI DOCTOR
            </span>
          </div>
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/')}
            className="text-sm font-bold"
          >
            Exit Analyzer
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Left Side: Info & Guidance */}
          <div className="flex-1 space-y-8">
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl md:text-6xl font-black font-display leading-[1.1]"
              >
                Clinical <br />
                <span className="gradient-text">Analysis</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-muted-foreground text-lg font-medium"
              >
                Enter your symptoms and patient details. Our AI will analyze the data against vast clinical databases to provide insights.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 gap-4">
               {[
                 { icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />, text: "HIPAA Compliant Processing" },
                 { icon: <Zap className="w-5 h-5 text-amber-500" />, text: "Real-time Neural Analysis" },
                 { icon: <Activity className="w-5 h-5 text-blue-500" />, text: "Probability Ranked Insights" }
               ].map((item, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.2 + idx * 0.1 }}
                   className="flex items-center gap-3 p-4 rounded-2xl glass"
                 >
                   {item.icon}
                   <span className="text-sm font-bold opacity-80">{item.text}</span>
                 </motion.div>
               ))}
            </div>
          </div>

          {/* Right Side: The Form */}
          <div className="flex-1">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                
                {/* Core Symptoms */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <h3 className="text-xl font-bold">Report Symptoms</h3>
                    <Activity className="w-5 h-5 text-primary opacity-50" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="symptoms" className="text-xs font-black uppercase tracking-widest opacity-60">Search Symptoms</Label>
                    <MultiSelect 
                      options={symptomOptions} 
                      selected={selectedSymptoms} 
                      onChange={setSelectedSymptoms} 
                      placeholder={isLoadingSymptoms ? "Initializing clinical DB..." : "e.g., Headache, Chest Pain..."}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="symptomText" className="text-xs font-black uppercase tracking-widest opacity-60">Detailed Description</Label>
                    <Textarea 
                      id="symptomText"
                      placeholder="Explain how you feel in detail..."
                      className="min-h-[120px] resize-none bg-background/50 border-border rounded-xl focus:ring-primary/20"
                      value={symptomText}
                      onChange={(e) => setSymptomText(e.target.value)}
                    />
                  </div>
                </div>

                {/* Patient Context */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <h3 className="text-lg font-bold">Patient Profile</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="age" className="text-xs font-bold opacity-60">Age</Label>
                      <Input 
                        id="age" 
                        type="number" 
                        placeholder="Years"
                        className="bg-background/50 rounded-xl"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="gender" className="text-xs font-bold opacity-60">Gender</Label>
                      <Select value={gender} onValueChange={(v) => setGender(v as DiagnosisRequestGender)}>
                        <SelectTrigger className="bg-background/50 rounded-xl">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="glass">
                          <SelectItem value={DiagnosisRequestGender.male}>Male</SelectItem>
                          <SelectItem value={DiagnosisRequestGender.female}>Female</SelectItem>
                          <SelectItem value={DiagnosisRequestGender.other}>Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="bloodPressure" className="text-xs font-bold opacity-60">Blood Pressure</Label>
                      <Select value={bloodPressure} onValueChange={(v) => setBloodPressure(v as DiagnosisRequestBloodPressure)}>
                        <SelectTrigger className="bg-background/50 rounded-xl">
                          <SelectValue placeholder="Indicate status if known" />
                        </SelectTrigger>
                        <SelectContent className="glass">
                          <SelectItem value={DiagnosisRequestBloodPressure.low}>Low</SelectItem>
                          <SelectItem value={DiagnosisRequestBloodPressure.normal}>Normal</SelectItem>
                          <SelectItem value={DiagnosisRequestBloodPressure.high}>High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <Button 
                    type="submit" 
                    disabled={predictMutation.isPending}
                    className="w-full h-16 text-lg font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    {predictMutation.isPending ? (
                      <span className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing Symptoms...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Get Diagnostic Insight
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    )}
                  </Button>
                </div>
                
                <p className="text-center text-[10px] uppercase font-black tracking-widest opacity-40">
                  AI analysis is for educational use only
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
