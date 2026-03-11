
import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Search, Loader2, Info, TreeDeciduous, Vote, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react';
import { verifyClaim } from '../services/geminiService';

const TruthPage = () => {
  const [claim, setClaim] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async () => {
    if (!claim.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const data = await verifyClaim(claim);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Verification failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getVoteIcon = (vote: string) => {
    return vote === 'Real' ? <CheckCircle className="w-4 h-4 text-green-500" /> : <AlertCircle className="w-4 h-4 text-red-500" />;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4" />
          RF Misinformation Classifier
        </div>
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Truth Engine</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Combat misinformation with ensemble-based verification. Paste a COVID-19 claim or news snippet below to see the AI consensus.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100 dark:border-slate-800 transition-colors">
        <div className="relative mb-8">
          <textarea
            value={claim}
            onChange={(e) => setClaim(e.target.value)}
            placeholder="Example: 'Drinking garlic water can cure COVID-19 within 24 hours according to recent studies...'"
            className="w-full min-h-[150px] p-6 bg-gray-50 dark:bg-slate-800 border-none rounded-3xl text-lg focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all resize-none"
          />
          <button
            onClick={handleVerify}
            disabled={isAnalyzing || !claim.trim()}
            className={`absolute bottom-6 right-6 px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all active:scale-95 ${
              isAnalyzing || !claim.trim()
                ? 'bg-gray-200 dark:bg-slate-700 text-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-none'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Ensemble...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Verify Claim
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-2xl flex gap-3 text-red-600 dark:text-red-400 mb-8 animate-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {result && !isAnalyzing && (
          <div className="space-y-10 animate-in fade-in zoom-in duration-500">
            <div className="flex flex-col md:flex-row items-center justify-between p-8 bg-gray-50 dark:bg-slate-800/50 rounded-3xl border border-gray-100 dark:border-slate-700">
              <div className="text-center md:text-left mb-6 md:mb-0">
                <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Final Classification</p>
                <div className={`text-5xl font-black flex items-center gap-4 ${
                  result.finalStatus === 'Real' ? 'text-green-600' : result.finalStatus === 'Fake' ? 'text-red-600' : 'text-amber-500'
                }`}>
                  {result.finalStatus === 'Real' ? <ShieldCheck className="w-12 h-12" /> : <ShieldAlert className="w-12 h-12" />}
                  {result.finalStatus}
                </div>
              </div>
              <div className="flex flex-col items-center md:items-end">
                <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Ensemble Confidence</p>
                <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{result.ensembleConfidence}%</div>
                <div className="w-32 h-2 bg-gray-200 dark:bg-slate-700 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${result.ensembleConfidence}%` }} />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-6">
                <TreeDeciduous className="w-5 h-5 text-indigo-500" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Random Forest Decision Breakdown</h3>
              </div>
              <div className="grid md:grid-cols-5 gap-4">
                {result.treeVotes.map((tree: any, i: number) => (
                  <div key={i} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:border-indigo-200 transition-all group">
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2 bg-gray-50 dark:bg-slate-800 rounded-lg text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                        <Vote className="w-4 h-4" />
                      </div>
                      {getVoteIcon(tree.vote)}
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2 leading-tight">{tree.name}</h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed italic line-clamp-3">
                      "{tree.reason}"
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-3xl border border-indigo-100 dark:border-indigo-900/50">
              <h4 className="text-lg font-bold text-indigo-900 dark:text-indigo-200 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5" />
                Overall Reasoning
              </h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {result.overallReasoning}
              </p>
            </div>
          </div>
        )}

        {!result && !isAnalyzing && (
          <div className="py-20 flex flex-col items-center justify-center text-center opacity-30">
            <ShieldCheck className="w-20 h-20 mb-6 text-gray-300" />
            <p className="text-xl font-medium text-gray-500">Awaiting user input for ensemble verification...</p>
          </div>
        )}
      </div>
      
      <div className="mt-12 p-8 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-3xl">
        <h4 className="text-sm font-bold text-amber-800 dark:text-amber-400 uppercase tracking-widest mb-2 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          Educational Disclaimer
        </h4>
        <p className="text-sm text-amber-700 dark:text-amber-300 leading-relaxed">
          The Truth Engine is an experimental tool demonstrating how AI ensembles can detect linguistic and factual patterns common in misinformation. It should be used as a supplementary tool alongside official sources like WHO, CDC, and verified medical journals.
        </p>
      </div>
    </div>
  );
};

export default TruthPage;
