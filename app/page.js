'use client';

import { useState } from 'react';

export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState(null);

  const countries = [
    {
      name: 'United States',
      flag: '🇺🇸',
      salary: '$120,000 - $200,000',
      techHubs: 'San Francisco, Seattle, New York, Austin',
      visaType: 'H-1B',
      pros: [
        'Highest salaries globally for CS graduates',
        'Massive tech industry with FAANG companies',
        'Strong demand for IIT graduates',
        'Vibrant startup ecosystem',
        'High demand for graphic designers in tech'
      ],
      cons: [
        'Competitive H-1B visa lottery',
        'High cost of living in tech hubs',
        'Healthcare costs'
      ],
      recommendation: 95,
      bestFor: 'Maximum earning potential'
    },
    {
      name: 'Switzerland',
      flag: '🇨🇭',
      salary: '$110,000 - $180,000',
      techHubs: 'Zurich, Geneva, Basel',
      visaType: 'Work Permit',
      pros: [
        'Second highest salaries globally',
        'Excellent work-life balance',
        'Low tax rates in some cantons',
        'High quality of life',
        'Growing tech scene'
      ],
      cons: [
        'Very high cost of living',
        'Difficult to obtain work permit',
        'Smaller tech market than US'
      ],
      recommendation: 88,
      bestFor: 'Work-life balance + high salary'
    },
    {
      name: 'Canada',
      flag: '🇨🇦',
      salary: '$85,000 - $140,000',
      techHubs: 'Toronto, Vancouver, Montreal',
      visaType: 'Express Entry',
      pros: [
        'Easiest path to permanent residency',
        'Points-based immigration (IIT degree = high points)',
        'Growing tech industry',
        'Multicultural society',
        'Quality of life'
      ],
      cons: [
        'Lower salaries than US',
        'High taxes',
        'Moderate cost of living'
      ],
      recommendation: 90,
      bestFor: 'Easy immigration + stable career'
    },
    {
      name: 'Germany',
      flag: '🇩🇪',
      salary: '$70,000 - $120,000',
      techHubs: 'Berlin, Munich, Frankfurt',
      visaType: 'EU Blue Card',
      pros: [
        'Strong engineering culture',
        'EU Blue Card for skilled workers',
        'Path to permanent residency',
        'Good work-life balance',
        'Lower cost of living than US/Switzerland'
      ],
      cons: [
        'Language barrier (German preferred)',
        'Lower salaries than US',
        'Bureaucracy'
      ],
      recommendation: 82,
      bestFor: 'European base + good benefits'
    },
    {
      name: 'Singapore',
      flag: '🇸🇬',
      salary: '$75,000 - $130,000',
      techHubs: 'Singapore City',
      visaType: 'Employment Pass',
      pros: [
        'Low tax rates (0-22%)',
        'Major Asian tech hub',
        'English speaking',
        'Close to India',
        'High quality of life'
      ],
      cons: [
        'High cost of living (housing)',
        'Smaller market than US',
        'Hot and humid climate'
      ],
      recommendation: 85,
      bestFor: 'Asia proximity + tax efficiency'
    },
    {
      name: 'United Kingdom',
      flag: '🇬🇧',
      salary: '$75,000 - $130,000',
      techHubs: 'London, Manchester, Cambridge',
      visaType: 'Skilled Worker Visa',
      pros: [
        'Strong tech scene in London',
        'English speaking',
        'Points-based visa system',
        'Rich creative/design industry',
        'Gateway to Europe'
      ],
      cons: [
        'High taxes',
        'High cost of living in London',
        'Post-Brexit challenges'
      ],
      recommendation: 80,
      bestFor: 'English-speaking + creative industries'
    },
    {
      name: 'Australia',
      flag: '🇦🇺',
      salary: '$80,000 - $140,000',
      techHubs: 'Sydney, Melbourne, Brisbane',
      visaType: 'Skilled Independent Visa',
      pros: [
        'Points-based immigration',
        'High quality of life',
        'English speaking',
        'Good work-life balance',
        'Strong tech growth'
      ],
      cons: [
        'Geographically isolated',
        'High cost of living',
        'Smaller tech market'
      ],
      recommendation: 78,
      bestFor: 'Quality of life + immigration ease'
    },
    {
      name: 'UAE (Dubai)',
      flag: '🇦🇪',
      salary: '$70,000 - $120,000',
      techHubs: 'Dubai, Abu Dhabi',
      visaType: 'Employment Visa',
      pros: [
        'Zero income tax',
        'Tax-free salary',
        'Growing tech hub',
        'Close to India',
        'Luxury lifestyle'
      ],
      cons: [
        'Hot climate',
        'Expensive lifestyle',
        'Work culture can be demanding',
        'No path to citizenship'
      ],
      recommendation: 75,
      bestFor: 'Tax-free income + proximity to India'
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Career Destination Advisor
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            🎓 IIT Delhi Graduate | 💻 Computer Science | 🎨 Graphic Design
          </p>
          <p className="text-lg text-gray-600">
            Find your ideal destination to maximize earnings and career growth
          </p>
        </div>

        {/* Quick Summary */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-indigo-100">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">🎯 Top Recommendation for You</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🥇</div>
              <h3 className="text-2xl font-bold mb-2">United States</h3>
              <p className="text-3xl font-bold mb-1">$120k-$200k</p>
              <p className="text-blue-100">Maximum earning potential</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🥈</div>
              <h3 className="text-2xl font-bold mb-2">Canada</h3>
              <p className="text-3xl font-bold mb-1">$85k-$140k</p>
              <p className="text-purple-100">Easiest immigration path</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-xl p-6 transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🥉</div>
              <h3 className="text-2xl font-bold mb-2">Switzerland</h3>
              <p className="text-3xl font-bold mb-1">$110k-$180k</p>
              <p className="text-indigo-100">Best work-life balance</p>
            </div>
          </div>
        </div>

        {/* All Countries */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {countries.map((country) => (
            <div
              key={country.name}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 border border-gray-100 cursor-pointer"
              onClick={() => setSelectedCountry(selectedCountry === country.name ? null : country.name)}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-5xl">{country.flag}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{country.name}</h3>
                    <p className="text-sm text-gray-500">{country.bestFor}</p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full font-bold">
                  {country.recommendation}%
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-green-600">{country.salary}</span>
                  <span className="text-gray-500 text-sm">USD/year</span>
                </div>
                <div className="text-sm text-gray-600">
                  <p><strong>Tech Hubs:</strong> {country.techHubs}</p>
                  <p><strong>Visa Type:</strong> {country.visaType}</p>
                </div>
              </div>

              {selectedCountry === country.name && (
                <div className="mt-4 pt-4 border-t border-gray-200 animate-fadeIn">
                  <div className="mb-4">
                    <h4 className="font-bold text-green-700 mb-2 flex items-center gap-2">
                      <span>✅</span> Pros
                    </h4>
                    <ul className="space-y-1">
                      {country.pros.map((pro, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-green-500 mt-1">•</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-700 mb-2 flex items-center gap-2">
                      <span>⚠️</span> Cons
                    </h4>
                    <ul className="space-y-1">
                      {country.cons.map((con, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-red-500 mt-1">•</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <button className="w-full mt-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all">
                {selectedCountry === country.name ? 'Show Less ▲' : 'Show Details ▼'}
              </button>
            </div>
          ))}
        </div>

        {/* Your Advantages */}
        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8 border border-indigo-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">🚀 Your Competitive Advantages</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-3 text-blue-900">🎓 IIT Delhi Degree</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Highly recognized globally, especially in US tech companies</li>
                <li>• Automatic advantage in H-1B sponsorship decisions</li>
                <li>• Higher starting salaries compared to other institutions</li>
                <li>• Strong alumni network worldwide</li>
              </ul>
            </div>
            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-3 text-purple-900">💻 Computer Science + Design</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Rare combination highly valued in tech industry</li>
                <li>• Perfect for UI/UX, frontend, and full-stack roles</li>
                <li>• Higher demand in creative tech hubs (SF, NYC, London)</li>
                <li>• Can command 15-25% salary premium</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Plan */}
        <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">📋 Recommended Action Plan</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-3xl mb-3">1️⃣</div>
              <h3 className="font-bold text-lg mb-2">Short Term (0-6 months)</h3>
              <p className="text-sm">Apply for US positions at FAANG/unicorns. Build portfolio showcasing CS + design skills.</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-3xl mb-3">2️⃣</div>
              <h3 className="font-bold text-lg mb-2">Backup Plan</h3>
              <p className="text-sm">Apply for Canada Express Entry while interviewing. Get PR approved as plan B.</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <div className="text-3xl mb-3">3️⃣</div>
              <h3 className="font-bold text-lg mb-2">Long Term Strategy</h3>
              <p className="text-sm">After 2-3 years in US, leverage experience for international opportunities or startup ventures.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 pb-8">
          <p className="text-sm">💡 All salary figures are approximate and based on 2024-2025 market data for IIT graduates with CS degrees</p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </main>
  );
}
