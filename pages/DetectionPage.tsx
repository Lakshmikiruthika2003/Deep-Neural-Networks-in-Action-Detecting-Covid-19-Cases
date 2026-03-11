
import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  RefreshCw, 
  Activity, 
  Share2, 
  Link as LinkIcon, 
  RotateCcw, 
  TreeDeciduous, 
  ShieldCheck, 
  ShieldAlert, 
  Cpu,
  Hash,
  Dna,
  Terminal
} from 'lucide-react';
import { analyzeXRay } from '../services/geminiService';

const DetectionPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [votingProgress, setVotingProgress] = useState<number>(0);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [sharedLink, setSharedLink] = useState<string | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (!selectedFile.type.startsWith('image/')) {
        setError('Please upload a valid image file.');
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setError(null);
      setResult(null);
      setSharedLink(null);
      setCurrentId(null);
      setVotingProgress(0);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) return;
    setIsAnalyzing(true);
    setError(null);
    setVotingProgress(0);

    const interval = setInterval(() => {
      setVotingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    try {
      const data = await analyzeXRay(preview);
      
      setTimeout(() => {
        setResult(data);
        const recordId = Date.now().toString();
        setCurrentId(recordId);

        const shareData = {
          id: recordId,
          timestamp: Date.now(),
          result: data.summary,
          status: `COVID-19 ${data.covidStatus} | Image: ${data.authenticityStatus}`,
          fullData: data
        };
        localStorage.setItem(`share_${recordId}`, JSON.stringify(shareData));
        
        const history = JSON.parse(localStorage.getItem('covi_history') || '[]');
        history.unshift({
          id: recordId,
          timestamp: Date.now(),
          imageUrl: preview,
          result: data.summary,
          confidence: data.ensembleConfidence,
          status: `COVID-19 ${data.covidStatus}`
        });
        localStorage.setItem('covi_history', JSON.stringify(history.slice(0, 20)));
        setIsAnalyzing(false);
      }, 1500);

    } catch (err: any) {
      clearInterval(interval);
      setError(err.message || 'Diagnostic service failure.');
      setIsAnalyzing(false);
    }
  };

  const handleShare = () => {
    if (!result || !currentId) return;
    const url = `${window.location.origin}${window.location.pathname}#/share/${currentId}`;
    setSharedLink(url);
    navigator.clipboard.writeText(url);
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    setSharedLink(null);
    setCurrentId(null);
    setVotingProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 transition-colors">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
          <Cpu className="w-4 h-4" />
          Ensemble Diagnostic Lab
        </div>
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Random Forest Diagnosis</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Upload any chest imaging to generate a multi-path consensus analysis. Our trees evaluate clinical markers and image authenticity.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left Column: Upload Area */}
        <div className="lg:col-span-5 space-y-6">
          <div 
            className={`border-2 border-dashed rounded-[3rem] p-8 transition-all flex flex-col items-center justify-center min-h-[500px] text-center relative overflow-hidden ${
              preview 
                ? 'border-blue-400 bg-white dark:bg-slate-900 dark:border-blue-800' 
                : 'border-gray-200 bg-white dark:bg-slate-900 dark:border-slate-800 hover:border-blue-400 shadow-sm'
            }`}
          >
            {preview ? (
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <div className="relative group w-full max-w-sm">
                  <img src={preview} alt="Preview" className="w-full h-auto rounded-[2.5rem] shadow-2xl border-4 border-white dark:border-slate-800 transition-transform group-hover:scale-[1.02]" />
                  <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] flex items-center justify-center">
                    <button onClick={reset} className="p-4 bg-white dark:bg-slate-800 text-red-500 rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all">
                      <RefreshCw className="w-6 h-6" />
                    </button>
                  </div>
                </div>
                {isAnalyzing && (
                  <div className="mt-8 w-full max-w-xs">
                    <div className="flex justify-between text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] mb-3">
                      <span>Analyzing Forest Nodes</span>
                      <span>{votingProgress}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 transition-all duration-300 ease-out" style={{ width: `${votingProgress}%` }} />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button 
                className="cursor-pointer flex flex-col items-center group bg-transparent border-none active:scale-95 transition-transform" 
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-[2.5rem] flex items-center justify-center text-blue-600 dark:text-blue-400 mb-8 group-hover:bg-blue-100 transition-all group-hover:rotate-12">
                  <Upload className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Upload Lung Scan</h3>
                <p className="text-gray-400 dark:text-gray-500 text-sm mb-8 px-10">Select an X-ray or CT image to trigger the ensemble diagnostic path.</p>
                <div className="px-12 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 dark:shadow-none uppercase tracking-widest text-xs">
                  Browse Files
                </div>
              </button>
            )}
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
          </div>

          <button
            disabled={!preview || isAnalyzing}
            onClick={handleAnalyze}
            className={`w-full py-5 rounded-3xl font-black text-xl flex items-center justify-center gap-3 transition-all shadow-2xl active:scale-95 ${
              !preview || isAnalyzing
                ? 'bg-gray-100 dark:bg-slate-800 text-gray-300 cursor-not-allowed shadow-none'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-300 dark:shadow-none'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Processing Trees...
              </>
            ) : (
              <>
                <Terminal className="w-6 h-6" />
                Run Forest Model
              </>
            )}
          </button>
        </div>

        {/* Right Column: Diagnostic Results */}
        <div className="lg:col-span-7 space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-[2.5rem] p-10 flex gap-6 animate-in slide-in-from-right duration-300">
              <AlertCircle className="w-10 h-10 text-red-500 flex-shrink-0" />
              <div>
                <h4 className="text-red-900 dark:text-red-400 font-bold text-xl mb-2">Critical Path Failure</h4>
                <p className="text-red-700 dark:text-red-300 mb-4">{error}</p>
                <button onClick={reset} className="font-black text-xs uppercase tracking-widest text-red-600 hover:underline">Retry Analysis</button>
              </div>
            </div>
          )}

          {!result && !isAnalyzing && !error && (
            <div className="h-full bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[3rem] p-16 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-blue-50 dark:bg-slate-800 rounded-[2rem] flex items-center justify-center mb-8 opacity-40">
                <TreeDeciduous className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-400 dark:text-gray-500 mb-3 tracking-tight">System Ready</h3>
              <p className="text-gray-400 dark:text-gray-600 max-w-xs mx-auto text-sm italic">Connect a diagnostic image to trigger the voting consensus forest.</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[3rem] p-10 space-y-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-100 dark:bg-slate-800 rounded-2xl animate-pulse"></div>
                <div className="h-8 bg-blue-50 dark:bg-slate-800 rounded-xl w-64 animate-pulse"></div>
              </div>
              <div className="grid grid-cols-5 gap-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="h-40 bg-gray-50 dark:bg-slate-800/50 rounded-3xl animate-pulse flex flex-col items-center justify-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-slate-800 rounded-full"></div>
                    <div className="h-2 bg-gray-100 dark:bg-slate-800 w-16 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result && (
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[3rem] p-10 shadow-sm animate-in zoom-in-95 duration-500">
              {/* Status Header */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12 pb-10 border-b border-gray-50 dark:border-slate-800">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg flex items-center gap-2 ${
                      result.covidStatus === 'Positive' ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
                    }`}>
                      {result.covidStatus === 'Positive' ? <ShieldAlert className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                      {result.covidStatus}
                    </span>
                    <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg flex items-center gap-2 ${
                      result.authenticityStatus === 'Real' ? 'bg-blue-600 text-white' : 'bg-amber-600 text-white'
                    }`}>
                      {result.authenticityStatus === 'Real' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                      IMAGE: {result.authenticityStatus}
                    </span>
                    {result.isMock && (
                      <span className="px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] bg-gray-100 dark:bg-slate-800 text-gray-500 flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5" />
                        SIMULATED ENSEMBLE
                      </span>
                    )}
                  </div>
                  <h3 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">Diagnostic Verdict</h3>
                </div>
                <div className="flex gap-3">
                  <button onClick={handleShare} className="p-4 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl hover:bg-blue-600 hover:text-white transition-all active:scale-95">
                    <Share2 className="w-6 h-6" />
                  </button>
                  <button onClick={reset} className="p-4 bg-gray-50 dark:bg-slate-800 text-gray-500 rounded-2xl hover:bg-gray-100 transition-all active:scale-95">
                    <RotateCcw className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {sharedLink && (
                <div className="mb-8 p-5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-2xl flex items-center justify-between gap-4 text-xs font-mono border border-green-100 dark:border-green-900/50 animate-in slide-in-from-top-2">
                  <span className="truncate">{sharedLink}</span>
                  <span className="bg-white dark:bg-slate-800 px-4 py-1.5 rounded-xl font-black uppercase tracking-widest text-[10px]">Copied</span>
                </div>
              )}

              {/* Voting Matrix */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <Hash className="w-6 h-6 text-blue-600" />
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white">Path Consensus Matrix</h4>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Confidence</span>
                    <span className="text-2xl font-black text-blue-600">{result.ensembleConfidence}%</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {result.treeVotes.map((tree: any, i: number) => (
                    <div key={i} className="bg-gray-50 dark:bg-slate-800/50 p-6 rounded-[2rem] border border-transparent hover:border-blue-200 dark:hover:border-blue-900 transition-all group overflow-hidden relative">
                      <div className="relative z-10">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-4 shadow-sm ${
                          ['Positive', 'Synthetic', 'Tampered', 'Affected', 'Suspicious', 'Fake'].includes(tree.vote) || ['Abnormal'].includes(tree.vote)
                            ? 'bg-red-100 text-red-600'
                            : 'bg-green-100 text-green-600'
                        }`}>
                          <Dna className="w-5 h-5" />
                        </div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-tight mb-1">{tree.name}</p>
                        <p className="text-sm font-bold text-gray-900 dark:text-white mb-2">{tree.vote}</p>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight italic line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity">"{tree.reason}"</p>
                      </div>
                      <div className="absolute inset-0 bg-blue-600/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Description */}
              <div className="p-8 bg-blue-50/50 dark:bg-blue-900/10 rounded-[2.5rem] border border-blue-100 dark:border-blue-900/50">
                <div className="flex items-center gap-3 mb-4 text-blue-600 dark:text-blue-300 font-black uppercase text-xs tracking-widest">
                  <FileText className="w-5 h-5" />
                  Technical Analysis Summary
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm italic font-medium">
                  "{result.summary}"
                </p>
              </div>

              <div className="mt-12 text-center border-t border-gray-50 dark:border-slate-800 pt-8">
                <p className="text-[10px] text-gray-400 dark:text-gray-500 max-w-lg mx-auto leading-relaxed">
                  DISCLAIMER: This diagnostic uses a Random Forest Ensemble simulation. While highly detailed, it is intended for educational and demonstrative purposes and does not constitute official medical advice.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetectionPage;
