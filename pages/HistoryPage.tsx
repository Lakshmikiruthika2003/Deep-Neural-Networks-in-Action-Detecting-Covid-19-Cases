
import React, { useEffect, useState, useMemo } from 'react';
import { History as HistoryIcon, Clock, Trash2, Search, FileX, Calendar, Filter, Download } from 'lucide-react';
import { AnalysisRecord } from '../types';

const HistoryPage = () => {
  const [history, setHistory] = useState<AnalysisRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    const savedHistory = localStorage.getItem('covi_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const deleteRecord = (id: string) => {
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    localStorage.setItem('covi_history', JSON.stringify(updated));
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      setHistory([]);
      localStorage.removeItem('covi_history');
    }
  };

  const filteredHistory = useMemo(() => {
    return history.filter(record => {
      const matchesSearch = record.result.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           record.status.toLowerCase().includes(searchTerm.toLowerCase());
      
      const recordDate = new Date(record.timestamp);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      
      if (start) start.setHours(0, 0, 0, 0);
      if (end) end.setHours(23, 59, 59, 999);
      
      const isWithinDateRange = (!start || recordDate >= start) && (!end || recordDate <= end);
      
      return matchesSearch && isWithinDateRange;
    });
  }, [history, searchTerm, startDate, endDate]);

  const exportToCSV = () => {
    if (filteredHistory.length === 0) return;

    const headers = ['ID', 'Date', 'Time', 'Status', 'Accuracy (%)', 'Result Summary'];
    const rows = filteredHistory.map(record => {
      const date = new Date(record.timestamp);
      const dateStr = date.toLocaleDateString();
      const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      // Clean result text: remove newlines and escape quotes
      const cleanedResult = record.result.replace(/\n/g, ' ').replace(/"/g, '""');
      
      return [
        record.id,
        dateStr,
        timeStr,
        record.status,
        record.confidence,
        `"${cleanedResult}"`
      ];
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `covivision_analysis_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Analysis History</h2>
          <p className="text-gray-500 dark:text-gray-400">Review your past chest X-ray screening records.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {filteredHistory.length > 0 && (
            <button 
              onClick={exportToCSV}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none active:scale-95"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          )}
          {history.length > 0 && (
            <button 
              onClick={clearAll}
              className="flex items-center gap-2 px-5 py-2.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm font-bold hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors border border-red-100 dark:border-red-900/30"
            >
              <Trash2 className="w-4 h-4" />
              Clear History
            </button>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 mb-10 shadow-sm">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search keywords or results..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 dark:text-white appearance-none"
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-slate-800 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 dark:text-white appearance-none"
            />
          </div>
        </div>
      </div>

      {filteredHistory.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-20 border-2 border-dashed border-gray-100 dark:border-slate-800 flex flex-col items-center text-center transition-colors">
          <div className="w-20 h-20 bg-gray-50 dark:bg-slate-800 text-gray-200 dark:text-slate-700 rounded-full flex items-center justify-center mb-6">
            <FileX className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No matching records</h3>
          <p className="text-gray-400 dark:text-gray-500 mb-8 max-w-xs">Adjust your search or filters to find what you're looking for.</p>
          <button 
            onClick={() => {setSearchTerm(''); setStartDate(''); setEndDate('');}} 
            className="px-8 py-3 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-slate-700 transition-all"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredHistory.map((record) => (
            <div key={record.id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-56 h-56 flex-shrink-0 relative overflow-hidden">
                  <img 
                    src={record.imageUrl} 
                    alt="Scanned X-Ray" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/10 dark:bg-black/40" />
                </div>
                <div className="flex-grow p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(record.timestamp).toLocaleDateString()} &bull; {new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        record.status.includes('Positive') 
                          ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' 
                          : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {record.status}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 line-clamp-3 text-sm leading-relaxed mb-4">
                      {record.result}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-sm font-semibold text-gray-400 dark:text-gray-500">
                      Ensemble Accuracy: <span className="text-blue-600 dark:text-blue-400">{record.confidence}%</span>
                    </div>
                    <button 
                      onClick={() => deleteRecord(record.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      title="Delete Record"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
