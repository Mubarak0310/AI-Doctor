import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Activity, Stethoscope, ArrowRight, User, HeartPulse, FileText } from 'lucide-react';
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

export default function Home() {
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
    <div className="min-h-screen bg-background pb-20">
      {/* Navigation / Header */}
      <header className="absolute top-0 w-full z-10 bg-white/50 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Stethoscope className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">
              AI Doctor
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/medical-hero.png`} 
            alt="Medical Hero Background" 
            className="w-full h-full object-cover opacity-10 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight"
          >
            Intelligent symptom analysis <br className="hidden md:block"/>
            <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">in seconds.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Describe how you're feeling and our clinical AI model will provide probability-ranked insights to help you understand your health better.
          </motion.p>
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white p-6 md:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Core Symptoms */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                <Activity className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-display font-semibold text-slate-800">Primary Symptoms</h3>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="symptoms" className="text-slate-600">Select specific symptoms from our clinical database</Label>
                <MultiSelect 
                  options={symptomOptions} 
                  selected={selectedSymptoms} 
                  onChange={setSelectedSymptoms} 
                  placeholder={isLoadingSymptoms ? "Loading symptoms database..." : "Search e.g., 'fever', 'cough'..."}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="symptomText" className="text-slate-600">Or describe in your own words</Label>
                <Textarea 
                  id="symptomText"
                  placeholder="I've been feeling extremely tired for the last three days and have a sharp pain in my lower back..."
                  className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-slate-200 focus:ring-primary/20"
                  value={symptomText}
                  onChange={(e) => setSymptomText(e.target.value)}
                />
              </div>
            </div>

            {/* Patient Context */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                <User className="w-5 h-5 text-primary" />
                <h3 className="text-xl font-display font-semibold text-slate-800">Patient Profile <span className="text-sm font-normal text-muted-foreground">(Optional)</span></h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input 
                    id="age" 
                    type="number" 
                    min="0" 
                    max="120" 
                    placeholder="Years"
                    className="bg-white/50 border-slate-200"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="gender">Biological Gender</Label>
                  <Select value={gender} onValueChange={(v) => setGender(v as DiagnosisRequestGender)}>
                    <SelectTrigger className="bg-white/50 border-slate-200">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={DiagnosisRequestGender.male}>Male</SelectItem>
                      <SelectItem value={DiagnosisRequestGender.female}>Female</SelectItem>
                      <SelectItem value={DiagnosisRequestGender.other}>Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bloodPressure" className="flex items-center gap-1">
                    <HeartPulse className="w-3.5 h-3.5 text-rose-500" />
                    Blood Pressure
                  </Label>
                  <Select value={bloodPressure} onValueChange={(v) => setBloodPressure(v as DiagnosisRequestBloodPressure)}>
                    <SelectTrigger className="bg-white/50 border-slate-200">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={DiagnosisRequestBloodPressure.low}>Low</SelectItem>
                      <SelectItem value={DiagnosisRequestBloodPressure.normal}>Normal</SelectItem>
                      <SelectItem value={DiagnosisRequestBloodPressure.high}>High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <Button 
                type="submit" 
                disabled={predictMutation.isPending}
                className="w-full md:w-auto px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                {predictMutation.isPending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing Data...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Generate Diagnosis
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </span>
                )}
              </Button>
            </div>
            
            <p className="text-center text-xs text-muted-foreground pt-4">
              By using AI Doctor, you agree that this is for educational purposes only. <br/>
              A mandatory disclaimer will be shown before results.
            </p>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
