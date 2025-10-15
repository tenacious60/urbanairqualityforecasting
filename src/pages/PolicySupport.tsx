import { MapPin, AlertTriangle, Users, Clock, Car, School, Sparkles, TrendingDown, FileText, Download, Share2, Calendar } from 'lucide-react';
import { useState } from 'react';
import { policyRecommendations } from '../data/mockData';

export default function PolicySupport() {
  const [trafficReduction, setTrafficReduction] = useState(0);
  const [constructionBan, setConstructionBan] = useState(false);
  const [industrialLimits, setIndustrialLimits] = useState(false);

  const getImpactColor = () => {
    const total = trafficReduction + (constructionBan ? 10 : 0) + (industrialLimits ? 8 : 0);
    if (total > 20) return 'text-green-600';
    if (total > 10) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getTotalImpact = () => {
    return trafficReduction + (constructionBan ? 10 : 0) + (industrialLimits ? 8 : 0);
  };

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'traffic': return Car;
      case 'school': return School;
      case 'firecracker': return Sparkles;
      default: return AlertTriangle;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Policy Support – Delhi</h1>
            <p className="text-gray-600">Forecast-driven insights for government and city authorities</p>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-600" />
            <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium outline-none">
              <option>Next 24h</option>
              <option>Next 48h</option>
              <option>Next Week</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-6 h-6 text-red-600" />
            <h3 className="font-semibold text-red-900">Critical Hotspots</h3>
          </div>
          <p className="text-sm text-red-700 mb-1">East Delhi tomorrow 8-10 AM</p>
          <p className="text-2xl font-bold text-red-900">AQI 350+</p>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6 text-orange-600" />
            <h3 className="font-semibold text-orange-900">Population at Risk</h3>
          </div>
          <p className="text-sm text-orange-700 mb-1">Citizens exposed to severe AQI</p>
          <p className="text-2xl font-bold text-orange-900">2.3M people</p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-6 h-6 text-purple-600" />
            <h3 className="font-semibold text-purple-900">Peak O₃ Alert</h3>
          </div>
          <p className="text-sm text-purple-700 mb-1">Severe levels expected</p>
          <p className="text-2xl font-bold text-purple-900">2-4 PM</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Action Zones Map</h2>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-green-500 rounded"></span>
                Safe
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-yellow-500 rounded"></span>
                Moderate
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-red-500 rounded"></span>
                Severe
              </span>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg h-96 relative flex items-center justify-center mb-4">
            <MapPin className="w-16 h-16 text-gray-400" />

            <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
              <h3 className="font-semibold text-gray-900 mb-2">Zone Details</h3>
              <div className="space-y-1 text-sm text-gray-700">
                <p><span className="font-medium">Location:</span> East Delhi</p>
                <p><span className="font-medium">NO₂:</span> 180 µg/m³</p>
                <p><span className="font-medium">O₃:</span> 240 µg/m³</p>
                <p><span className="font-medium">Population:</span> 450K</p>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
              <h4 className="text-xs font-semibold text-gray-700 mb-2">Suggested Interventions</h4>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 bg-red-100 text-red-700 rounded">Traffic Restriction</span>
                <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded">Construction Ban</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">School Advisory</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Scenario Analysis</h2>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Traffic Reduction</label>
                <span className={`text-sm font-bold ${getImpactColor()}`}>{trafficReduction}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={trafficReduction}
                onChange={(e) => setTrafficReduction(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <p className="text-xs text-gray-600 mt-1">AQI improves by {Math.round(trafficReduction * 0.5)}%</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Construction Ban</label>
                <input
                  type="checkbox"
                  checked={constructionBan}
                  onChange={(e) => setConstructionBan(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span className="px-2 py-1 bg-gray-100 rounded">Enforce in hotspots</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">NO₂ drops by 10%</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Industrial Limits</label>
                <input
                  type="checkbox"
                  checked={industrialLimits}
                  onChange={(e) => setIndustrialLimits(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span className="px-2 py-1 bg-gray-100 rounded">Reduce emissions</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">O₃ drops by 8%</p>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-900">Total Impact</span>
                <span className={`text-lg font-bold ${getImpactColor()}`}>
                  {getTotalImpact()}%
                </span>
              </div>
              <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                Run Analysis
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Auto-Generated Recommendations</h2>

          <div className="space-y-4">
            {policyRecommendations.map((rec, idx) => {
              const Icon = getRecommendationIcon(rec.type);
              return (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{rec.title}</h3>
                        <span className={`px-2 py-1 border rounded text-xs font-medium ${getPriorityColor(rec.priority)}`}>
                          {rec.priority} Priority
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{rec.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <TrendingDown className="w-3 h-3" />
                          Impact: {rec.impact}
                        </span>
                        {rec.type === 'school' && (
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            Protect: {rec.impact}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Policy Reports</h2>

            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-red-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Emergency Action Plan</h3>
                      <p className="text-xs text-gray-600 mt-1">Comprehensive response strategy for severe AQI events</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors">
                  Generate Report
                </button>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-green-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Impact Assessment</h3>
                      <p className="text-xs text-gray-600 mt-1">Detailed analysis of intervention effectiveness</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors">
                  Export Data
                </button>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Public Advisory</h3>
                      <p className="text-xs text-gray-600 mt-1">Citizen communication templates and guidelines</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                  Create Advisory
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>

            <div className="space-y-3">
              <button className="w-full py-3 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <AlertTriangle className="w-4 h-4 text-gray-600" />
                Send Emergency Alert
              </button>

              <button className="w-full py-3 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <Share2 className="w-4 h-4 text-gray-600" />
                Share with Authorities
              </button>

              <button className="w-full py-3 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <Calendar className="w-4 h-4 text-gray-600" />
                Schedule Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
