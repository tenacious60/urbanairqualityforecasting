import { Calendar, TrendingUp, Download, BarChart3, Filter, Search } from 'lucide-react';
import { useState } from 'react';

export default function HistoricalData() {
  const [dateRange, setDateRange] = useState('7days');
  const [pollutant, setPollutant] = useState('both');

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Historical Data</h1>
            <p className="text-gray-600">Analyze past air quality trends and patterns</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
              <Download className="w-4 h-4" />
              Export Data
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 3 Months</option>
              <option value="year">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pollutant</label>
            <select
              value={pollutant}
              onChange={(e) => setPollutant(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="both">Both (NO₂ & O₃)</option>
              <option value="no2">NO₂ Only</option>
              <option value="o3">O₃ Only</option>
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
              <option>Delhi (All Areas)</option>
              <option>East Delhi</option>
              <option>West Delhi</option>
              <option>North Delhi</option>
              <option>South Delhi</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
              <Filter className="w-4 h-4" />
              Apply
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Average NO₂</span>
            <TrendingUp className="w-4 h-4 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">125 µg/m³</p>
          <p className="text-xs text-green-600">↓ 12% vs last period</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Average O₃</span>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">98 µg/m³</p>
          <p className="text-xs text-red-600">↑ 8% vs last period</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Peak AQI</span>
            <BarChart3 className="w-4 h-4 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">387</p>
          <p className="text-xs text-gray-600">Severe level reached</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Good Air Days</span>
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">3/30</p>
          <p className="text-xs text-gray-600">10% of period</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Trend Analysis</h2>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2 px-3 py-1 bg-orange-50 border border-orange-200 rounded-lg text-sm">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                NO₂
              </span>
              <span className="flex items-center gap-2 px-3 py-1 bg-green-50 border border-green-200 rounded-lg text-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                O₃
              </span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg h-80 flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Historical Trend Chart</p>
              <p className="text-xs text-gray-400 mt-1">Last 30 Days</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Statistics</h2>

          <div className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-xs text-red-700 mb-1">Days with Severe AQI</p>
              <p className="text-2xl font-bold text-red-900">8</p>
            </div>

            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <p className="text-xs text-orange-700 mb-1">Days with Poor AQI</p>
              <p className="text-2xl font-bold text-orange-900">12</p>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-700 mb-1">Days with Moderate AQI</p>
              <p className="text-2xl font-bold text-yellow-900">7</p>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-xs text-green-700 mb-1">Days with Good AQI</p>
              <p className="text-2xl font-bold text-green-900">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Daily Patterns</h2>

          <div className="bg-gray-50 rounded-lg h-64 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Average Hourly Distribution</p>
              <p className="text-xs text-gray-400 mt-1">Peak hours: 8-10 AM, 6-8 PM</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Data Table</h2>

          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-3 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-3 font-semibold text-gray-700">NO₂</th>
                  <th className="text-left py-3 px-3 font-semibold text-gray-700">O₃</th>
                  <th className="text-left py-3 px-3 font-semibold text-gray-700">AQI</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: '2025-09-30', no2: 145, o3: 98, aqi: 'Poor' },
                  { date: '2025-09-29', no2: 132, o3: 87, aqi: 'Moderate' },
                  { date: '2025-09-28', no2: 178, o3: 112, aqi: 'Poor' },
                  { date: '2025-09-27', no2: 210, o3: 145, aqi: 'Severe' },
                  { date: '2025-09-26', no2: 95, o3: 76, aqi: 'Moderate' },
                  { date: '2025-09-25', no2: 82, o3: 65, aqi: 'Moderate' },
                  { date: '2025-09-24', no2: 118, o3: 89, aqi: 'Moderate' }
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-3 text-gray-900">{row.date}</td>
                    <td className="py-3 px-3 text-orange-600 font-medium">{row.no2}</td>
                    <td className="py-3 px-3 text-green-600 font-medium">{row.o3}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        row.aqi === 'Severe' ? 'bg-red-100 text-red-800' :
                        row.aqi === 'Poor' ? 'bg-orange-100 text-orange-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {row.aqi}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium">
              ← Previous
            </button>
            <span className="text-sm text-gray-600">Page 1 of 5</span>
            <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-medium">
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
