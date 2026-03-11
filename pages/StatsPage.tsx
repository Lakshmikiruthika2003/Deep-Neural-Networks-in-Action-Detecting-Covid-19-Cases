
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts';
import { Globe, TrendingUp, Users, HeartPulse, UserCircle, LayoutDashboard } from 'lucide-react';
import { AnalysisRecord } from '../types';

const mockDailyData = [
  { name: 'Day 1', cases: 400, recoveries: 240, deaths: 10 },
  { name: 'Day 5', cases: 1200, recoveries: 600, deaths: 35 },
  { name: 'Day 10', cases: 2800, recoveries: 1400, deaths: 72 },
  { name: 'Day 15', cases: 5400, recoveries: 3200, deaths: 110 },
  { name: 'Day 20', cases: 7800, recoveries: 5400, deaths: 155 },
  { name: 'Day 25', cases: 9200, recoveries: 7100, deaths: 198 },
  { name: 'Day 30', cases: 10500, recoveries: 8900, deaths: 220 },
];

const mockRegionData = [
  { name: 'USA', value: 4500, color: '#3b82f6' },
  { name: 'India', value: 3800, color: '#f59e0b' },
  { name: 'Brazil', value: 2900, color: '#10b981' },
  { name: 'France', value: 2200, color: '#8b5cf6' },
  { name: 'Germany', value: 1800, color: '#ef4444' },
];

const StatsPage = () => {
  const isDark = document.documentElement.classList.contains('dark');
  const navigate = useNavigate();
  const [history, setHistory] = useState<AnalysisRecord[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('covi_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const personalDistribution = useMemo(() => {
    const counts = history.reduce((acc: any, record) => {
      const status = record.status || 'Inconclusive';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
      color: name.includes('Positive') ? '#ef4444' : name.includes('Negative') ? '#10b981' : '#94a3b8'
    }));
  }, [history]);

  const personalActivity = useMemo(() => {
    const dailyMap = history.reduce((acc: any, record) => {
      const date = new Date(record.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(dailyMap)
      .map(([date, count]) => ({ date, count }))
      .reverse()
      .slice(-7);
  }, [history]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm uppercase tracking-widest mb-2">
            <LayoutDashboard className="w-4 h-4" />
            Analytics Dashboard
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Global & Personal Insights</h2>
          <p className="text-gray-500 dark:text-gray-400">Comparing real-world pandemic trends with your screening activity.</p>
        </div>
        <button 
          onClick={() => navigate('/detection')}
          className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 dark:shadow-none active:scale-95 text-sm"
        >
          New Analysis
        </button>
      </div>

      {/* Global Summary Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Cases', value: '775.5M', icon: Globe, color: 'blue' },
          { label: 'Recovered', value: '720.1M', icon: HeartPulse, color: 'green' },
          { label: 'Active Cases', value: '48.3M', icon: TrendingUp, color: 'amber' },
          { label: 'Total Deaths', value: '7.1M', icon: Users, color: 'rose' },
        ].map((stat, i) => (
          <button 
            key={i} 
            onClick={() => navigate('/resources')}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 active:scale-95 text-left"
          >
            <div className={`w-10 h-10 bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 dark:text-${stat.color}-400 rounded-xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-black text-gray-900 dark:text-white mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wide">{stat.label}</div>
          </button>
        ))}
      </div>

      {/* Personal History Section */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center">
            <UserCircle className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Your Analysis Summary</h3>
        </div>

        {history.length === 0 ? (
          <div className="bg-gray-50 dark:bg-slate-900/50 border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-3xl p-12 text-center">
            <p className="text-gray-500 dark:text-gray-400 font-medium italic">No personal history found. Start an analysis to see your trends.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
              <h4 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-6">Status Distribution</h4>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={personalDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {personalDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: isDark ? '#1e293b' : '#fff' }}
                      itemStyle={{ color: isDark ? '#fff' : '#000' }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
              <h4 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-6">Screening Activity (Last 7 Days)</h4>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={personalActivity}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#f1f5f9"} />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: isDark ? '#64748b' : '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: isDark ? '#64748b' : '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                      cursor={{fill: isDark ? '#334155' : '#f8fafc'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: isDark ? '#1e293b' : '#fff' }}
                    />
                    <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Global Charts */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-8">Daily Transmission Trends</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockDailyData}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#f1f5f9"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: isDark ? '#64748b' : '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: isDark ? '#64748b' : '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    backgroundColor: isDark ? '#1e293b' : '#fff',
                    color: isDark ? '#fff' : '#000'
                  }}
                />
                <Area type="monotone" dataKey="cases" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCases)" />
                <Area type="monotone" dataKey="recoveries" stroke="#10b981" strokeWidth={3} fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-8">Top Affected Regions (Mock)</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockRegionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={isDark ? "#334155" : "#f1f5f9"} />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: isDark ? '#94a3b8' : '#475569', fontWeight: 600, fontSize: 13}}
                />
                <Tooltip 
                   cursor={{fill: isDark ? '#334155' : '#f8fafc'}}
                   contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    backgroundColor: isDark ? '#1e293b' : '#fff'
                  }}
                />
                <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={32}>
                  {mockRegionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
