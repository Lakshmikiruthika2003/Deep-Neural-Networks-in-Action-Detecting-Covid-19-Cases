
import React from 'react';
import { Shield, BookOpen, UserCheck, PhoneCall, ExternalLink, Info } from 'lucide-react';

const ResourcesPage = () => {
  const handleFindClinic = () => {
    window.open('https://www.google.com/maps/search/COVID-19+testing+center+near+me', '_blank');
  };

  const categories = [
    {
      title: "Prevention Guidelines",
      icon: Shield,
      color: "blue",
      items: [
        "Wear masks in high-risk environments.",
        "Practice physical distancing (min 2 meters).",
        "Wash hands frequently with soap for 20s.",
        "Ensure proper ventilation in indoor spaces."
      ]
    },
    {
      title: "Symptoms & Self-Care",
      icon: Info,
      color: "green",
      items: [
        "Fever, dry cough, and fatigue.",
        "Loss of taste or smell indicators.",
        "Stay hydrated and rest if symptoms are mild.",
        "Monitor blood oxygen levels regularly."
      ]
    },
    {
      title: "Vaccination Info",
      icon: UserCheck,
      color: "indigo",
      items: [
        "Keep up to date with booster doses.",
        "Vaccines reduce severe hospitalization risk.",
        "Check availability at your local clinics.",
        "Side effects are usually temporary."
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Health & Educational Resources</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Accurate information is your best defense. Explore verified guidelines from global health organizations.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {categories.map((cat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
            <div className={`w-14 h-14 bg-${cat.color}-50 dark:bg-${cat.color}-900/20 text-${cat.color}-600 dark:text-${cat.color}-400 rounded-2xl flex items-center justify-center mb-6`}>
              <cat.icon className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{cat.title}</h3>
            <ul className="space-y-4">
              {cat.items.map((item, j) => (
                <li key={j} className="flex gap-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  <div className={`w-1.5 h-1.5 rounded-full bg-${cat.color}-500 mt-2 flex-shrink-0`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-blue-500/20 transition-all duration-500">
        <div className="relative z-10 md:flex items-center justify-between gap-10">
          <div className="mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <PhoneCall className="w-6 h-6" />
              Emergency Contacts
            </h3>
            <p className="text-blue-100 mb-6 max-w-md">
              If you experience difficulty breathing, chest pain, or confusion, seek emergency medical care immediately.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="tel:911" className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl font-bold transition-all border border-white/20 active:scale-95">
                Call Emergency (911)
              </a>
              <button 
                onClick={handleFindClinic}
                className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-xl active:scale-95"
              >
                Find Nearest Clinic
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: 'WHO Official', url: 'https://who.int' },
              { name: 'CDC Guidelines', url: 'https://cdc.gov' },
              { name: 'Johns Hopkins', url: 'https://coronavirus.jhu.edu' },
              { name: 'Global Tracker', url: '#' },
            ].map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group active:scale-95">
                <span className="font-medium text-sm">{link.name}</span>
                <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full -ml-32 -mb-32 blur-3xl" />
      </div>
    </div>
  );
};

export default ResourcesPage;
