import React from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  ShieldCheck, 
  Zap, 
  Activity, 
  ArrowRight, 
  BrainCircuit, 
  Clock, 
  Heart,
  BarChart3,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Landing() {
  const [, setLocation] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const features = [
    {
      icon: <BrainCircuit className="w-6 h-6 text-primary" />,
      title: "Advanced AI Core",
      description: "Trained on millions of clinical records to provide high-precision symptom analysis."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
      title: "Private & Secure",
      description: "Your health data is analyzed locally and never stored without your explicit consent."
    },
    {
      icon: <Clock className="w-6 h-6 text-amber-500" />,
      title: "Instant Results",
      description: "Get detailed insights and probability-ranked predictions in under 10 seconds."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-xl">
              <BrainCircuit className="w-8 h-8 text-primary" />
            </div>
            <span className="font-display font-black text-2xl tracking-tighter gradient-text">
              AI DOCTOR
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#security" className="hover:text-primary transition-colors">Security</a>
          </div>
          <Button 
            onClick={() => setLocation('/analyze')}
            className="rounded-full px-6 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
          >
            Launch Analyzer
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex-1 text-center lg:text-left space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4">
              <Zap className="w-3 h-3 fill-primary" /> Future of Healthcare
            </motion.div>
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-black font-display leading-[0.9] tracking-tighter"
            >
              Your Personal <br />
              <span className="gradient-text">Clinical AI</span>
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0"
            >
              Transforming symptom analysis with cutting-edge artificial intelligence. 
              Explain your condition simply, and get professional-grade insights immediately.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <Button 
                onClick={() => setLocation('/analyze')}
                size="lg" 
                className="rounded-2xl px-8 h-16 text-lg font-bold bg-primary hover:scale-105 transition-transform"
              >
                Start Free Diagnosis <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-2xl px-8 h-16 text-lg font-bold border-2"
              >
                View Demo
              </Button>
            </motion.div>
            
            <motion.div variants={itemVariants} className="pt-8 flex items-center justify-center lg:justify-start gap-8 opacity-60 grayscale border-t border-border mt-12 overflow-hidden">
               {/* Corporate logos placeholders */}
               <div className="font-black italic text-xl">HEALTH-TECH</div>
               <div className="font-black italic text-xl">MED-SOFT</div>
               <div className="font-black italic text-xl">BIO-AI</div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* 3D-like Visual */}
            <div className="relative z-10 animate-float">
               <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl opacity-30 rounded-full" />
               <div className="bg-white/10 backdrop-blur-3xl border border-white/20 p-8 rounded-[3rem] shadow-2xl overflow-hidden group">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 bg-primary/10 rounded-2xl flex flex-col gap-4">
                       <Activity className="w-10 h-10 text-primary" />
                       <div className="space-y-1">
                          <div className="text-xs font-bold opacity-50 uppercase">Analysis</div>
                          <div className="text-2xl font-black">98.4%</div>
                       </div>
                    </div>
                    <div className="p-6 bg-secondary/10 rounded-2xl flex flex-col gap-4">
                       <Heart className="w-10 h-10 text-secondary" />
                       <div className="space-y-1">
                          <div className="text-xs font-bold opacity-50 uppercase">Vitality</div>
                          <div className="text-2xl font-black">Optimal</div>
                       </div>
                    </div>
                    <div className="col-span-2 p-6 bg-slate-500/5 rounded-2xl flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                             <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                          </div>
                          <div className="text-sm font-bold">Neural Core Online</div>
                       </div>
                       <div className="text-xs font-medium opacity-60">Version 4.2.0</div>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-6 border border-white/10 rounded-2xl bg-gradient-to-br from-white/5 to-white/10">
                     <div className="flex items-center gap-4 mb-4">
                        <Search className="w-5 h-5 text-primary" />
                        <div className="h-2 w-full bg-primary/20 rounded-full overflow-hidden">
                           <motion.div 
                             className="h-full bg-primary"
                             initial={{ width: "0%" }}
                             animate={{ width: "100%" }}
                             transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                           />
                        </div>
                     </div>
                     <div className="text-sm italic opacity-70">Scanning clinical databases...</div>
                  </div>
               </div>
            </div>

            {/* Background blobs */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-3xl md:text-5xl font-black font-display">Engineered for Precision</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our AI is built on a foundation of clinical research and modern data science.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-background border border-border shadow-xl hover:shadow-primary/5 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 border-y border-border overflow-hidden relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
               <div className="space-y-2">
                  <div className="text-4xl lg:text-6xl font-black gradient-text">99%</div>
                  <div className="text-sm font-bold uppercase tracking-widest opacity-60">Accuracy</div>
               </div>
               <div className="space-y-2">
                  <div className="text-4xl lg:text-6xl font-black gradient-text">1.2M+</div>
                  <div className="text-sm font-bold uppercase tracking-widest opacity-60">Diagnoses</div>
               </div>
               <div className="space-y-2">
                  <div className="text-4xl lg:text-6xl font-black gradient-text">24/7</div>
                  <div className="text-sm font-bold uppercase tracking-widest opacity-60">Availability</div>
               </div>
               <div className="space-y-2">
                  <div className="text-4xl lg:text-6xl font-black gradient-text">0s</div>
                  <div className="text-sm font-bold uppercase tracking-widest opacity-60">Wait Time</div>
               </div>
            </div>
         </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative">
         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-[3rem] p-12 lg:p-20 text-center space-y-8 relative overflow-hidden text-white shadow-2xl shadow-primary/40">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-32 -mb-32" />
               
               <h2 className="text-4xl md:text-6xl font-black font-display tracking-tight">Ready to understand <br /> your health better?</h2>
               <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto font-medium">
                  Join thousands of users who trust AI Doctor for their initial health assessments. 
                  Fast, accurate, and completely private.
               </p>
               <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                  <Button 
                    onClick={() => setLocation('/analyze')}
                    size="lg" 
                    variant="secondary" 
                    className="rounded-2xl px-12 h-16 text-lg font-black text-primary hover:scale-105 transition-transform"
                  >
                     Analyze Symptoms Now
                  </Button>
                  <Button 
                    size="lg" 
                    variant="link" 
                    className="rounded-2xl px-8 h-16 text-lg font-bold text-white hover:text-white/80"
                  >
                     Talk to an advisor
                  </Button>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 opacity-60">
            <div className="flex items-center gap-2">
               <BrainCircuit className="w-5 h-5 text-primary" />
               <span className="font-display font-black tracking-tight text-lg">AI DOCTOR</span>
            </div>
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
               <a href="#" className="hover:text-primary transition-colors">Privacy</a>
               <a href="#" className="hover:text-primary transition-colors">Terms</a>
               <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
            <div className="text-xs font-medium">
               © 2026 AI Doctor Inc. All rights reserved.
            </div>
         </div>
      </footer>
    </div>
  );
}
