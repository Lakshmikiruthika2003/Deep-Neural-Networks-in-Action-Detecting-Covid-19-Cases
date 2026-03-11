
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, Activity, ChevronLeft, Calendar, FileText, Share2 } from 'lucide-react';

const ShareSummaryPage = () => {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`share_${id}`);
    if (saved) {
      setData(JSON.parse(saved));
    } else {
      setError(true);
    }
  }, [id]);

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileText className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Link Expired or Invalid</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">This shared summary is no longer available. Analysis results are stored locally for privacy.</p>
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline">
          <ChevronLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8">
        <Link to="/detection" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Back to Detection
        </Link>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="bg-blue-600 p-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Activity className="w-8 h-8" />
            <h1 className="text-2xl font-black tracking-tight uppercase">Analysis Summary</h1>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-blue-100">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(data.timestamp).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full">
              <Share2 className="w-3.5 h-3.5" />
              Shared Report
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="mb-10">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-2">Classification Status</span>
            <div className={`text-4xl font-black ${
              data.status.includes('Positive') ? 'text-red-600' : 'text-green-600'
            }`}>
              {data.status}
            </div>
          </div>

          <div className="prose prose-blue dark:prose-invert max-w-none">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Ensemble Observations
            </h4>
            <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-3xl text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed border border-gray-100 dark:border-slate-700">
              {data.result}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-gray-400 dark:text-gray-500">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              <span className="text-xs font-medium uppercase tracking-wider">Verified AI Analysis</span>
            </div>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 italic max-w-xs text-center md:text-right">
              Privacy Notice: Original X-ray images are never shared via summary links. This report contains text observations only.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Want to perform your own AI screening?</p>
        <Link to="/detection" className="inline-block px-10 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 dark:shadow-none uppercase tracking-widest text-sm">
          Get Started with CoviVision
        </Link>
      </div>
    </div>
  );
};

export default ShareSummaryPage;
