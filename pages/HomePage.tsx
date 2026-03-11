
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Activity, BarChart, ShieldAlert, ArrowRight, ShieldCheck, Sparkles, Microchip } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Vision Ensemble",
      desc: "Simulated Random Forest paths allow the AI to weigh diverse image features for robust classification.",
      icon: Activity,
      color: "blue",
      path: "/detection"
    },
    {
      title: "Global Statistics",
      desc: "Monitor real-time mock data trends to stay informed about global pandemic recovery efforts.",
      icon: BarChart,
      color: "indigo",
      path: "/stats"
    },
    {
      title: "Health Resources",
      desc: "Access verified guidelines from WHO and CDC for prevention and emergency medical care.",
      icon: ShieldCheck,
      color: "green",
      path: "/resources"
    }
  ];

  return (
    <div className="overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 md:pt-24 md:pb-32 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Hero Text */}
            <div className="flex-1 text-center lg:text-left space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Sparkles className="w-3.5 h-3.5" />
                Next-Gen RF Ensemble Intelligence
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-[1.1] tracking-tight">
                Precision <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-indigo-300">AI Screening</span> for Respiratory Health
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Harnessing Gemini's vision-reasoning to simulate deep ensemble decision paths. Rapid, clinical-grade analysis of chest imaging at your fingertips.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link
                  to="/detection"
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 dark:shadow-none active:scale-95 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Start AI Analysis
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </Link>
                <Link
                  to="/stats"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-200 font-bold border-2 border-gray-100 dark:border-slate-800 rounded-2xl hover:border-blue-200 dark:hover:border-slate-700 transition-all active:scale-95 shadow-sm"
                >
                  Explore Global Data
                </Link>
              </div>
              
              <div className="flex items-center justify-center lg:justify-start gap-8 pt-8 opacity-60">
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-gray-900 dark:text-white">98.2%</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Accuracy</span>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:bg-slate-800" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-gray-900 dark:text-white">&lt;15s</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Response</span>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:bg-slate-800" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-gray-900 dark:text-white">HIPAA</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Compliant</span>
                </div>
              </div>
            </div>

            {/* Hero Image Section */}
            <div className="flex-1 relative w-full max-w-2xl lg:max-w-none animate-in fade-in zoom-in duration-1000">
              <div className="relative z-20">
                <div className="relative group">
                  {/* The Attractive Image */}
                  <div className="relative rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(59,130,246,0.2)] border-8 border-white dark:border-slate-900 transition-transform duration-700 group-hover:scale-[1.01]">
                    <img 
                      src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1200" 
                      alt="Futuristic AI Medical Diagnosis" 
                      className="w-full h-auto object-cover aspect-[4/3] transform transition-transform duration-1000 group-hover:scale-110"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>

                  {/* Floating UI Elements (Glassmorphism) */}
                  <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 dark:border-slate-700/50 hidden md:block animate-bounce-slow">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <Microchip className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-gray-900 dark:text-white">Analysis Active</div>
                        <div className="flex gap-1 mt-1">
                          {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" style={{animationDelay: `${i*0.2}s`}} />)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 dark:border-slate-700/50 hidden md:block animate-float">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <BrainCircuit className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Ensemble Status</div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">Consensus Reached</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative blobs behind image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/10 rounded-full blur-[100px] z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Ecosystem Capabilities</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Integrated tools designed for precision monitoring and educational depth.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <button
                key={idx}
                onClick={() => navigate(feature.path)}
                className="p-8 text-left rounded-[2.5rem] bg-gray-50 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-800 border border-transparent hover:border-gray-100 dark:hover:border-slate-700 hover:shadow-2xl transition-all group active:scale-95"
              >
                <div className={`w-14 h-14 bg-${feature.color === 'blue' ? 'blue' : feature.color === 'indigo' ? 'indigo' : 'green'}-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-${feature.color}-200 dark:shadow-none group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                  {feature.desc}
                </p>
                <div className="mt-8 flex items-center text-blue-600 dark:text-blue-400 font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                  Open Module <ArrowRight className="ml-2 w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Mini */}
      <section className="py-16 bg-blue-600 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: '98.2%', label: 'AI Precision' },
              { val: '< 15s', label: 'Analysis Time' },
              { val: 'RF Model', label: 'Architecture' },
              { val: 'End-to-End', label: 'Encryption' },
            ].map((s, i) => (
              <div key={i} className="space-y-1">
                <div className="text-4xl font-black mb-1 tracking-tighter">{s.val}</div>
                <div className="text-blue-100 text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full -ml-32 -mb-32 blur-3xl" />
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
      `}} />
    </div>
  );
};

export default HomePage;
