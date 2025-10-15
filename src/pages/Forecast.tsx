import { Clock, Calendar, BarChart3, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { generate48HourForecast } from '../data/mockData';
import HeatMap from '../components/HeatMap';

export default function Forecast() {
  const [selectedHour, setSelectedHour] = useState(0);
  const [pollutant, setPollutant] = useState<'NO2' | 'O3'>('NO2');

  const forecast = generate48HourForecast();

  const generateHeatmapForHour = (hour: number) => {
    const baseValue = 100 + hour * 2;
    return [
      { lat: 28.7, lng: 77.1, value: baseValue + 20, label: 'Central Delhi' },
      { lat: 28.65, lng: 77.2, value: baseValue + 10, label: 'South Delhi' },
      { lat: 28.75, lng: 77.15, value: baseValue + 30, label: 'North Delhi' },
      { lat: 28.68, lng: 77.05, value: baseValue, label: 'West Delhi' },
      { lat: 28.72, lng: 77.25, value: baseValue + 15, label: 'East Delhi' },
    ];
  };

  const hours = Array.from({ length: 48 }, (_, i) => i);

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              48-Hour Pollutant Forecast
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Time series forecast with spatial heatmap visualization
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
              <BarChart3 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <select
                value={pollutant}
                onChange={(e) => setPollutant(e.target.value as 'NO2' | 'O3')}
                className="bg-transparent border-none outline-none text-sm font-medium text-gray-900 dark:text-gray-100"
              >
                <option value="NO2">NO₂</option>
                <option value="O3">O₃</option>
                <option value="PM2.5">PM2.5</option>
                <option value="PM10">PM10</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
        <div className="lg:col-span-3">
          <HeatMap
            title={`${pollutant} Forecast - Hour ${selectedHour} (${new Date(Date.now() + selectedHour * 3600000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })})`}
            data={generateHeatmapForHour(selectedHour)}
            height="h-96"
          />
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Forecast Details</h3>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="font-semibold text-blue-900 dark:text-blue-300">Current Selection</span>
              </div>
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {new Date(Date.now() + selectedHour * 3600000).toLocaleString()}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Pollutant Levels</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900 rounded">
                  <span className="text-sm text-gray-600 dark:text-gray-400">NO₂</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {(100 + selectedHour * 2).toFixed(1)} µg/m³
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900 rounded">
                  <span className="text-sm text-gray-600 dark:text-gray-400">O₃</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {(65 + selectedHour * 1.5).toFixed(1)} µg/m³
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-900 rounded">
                  <span className="text-sm text-gray-600 dark:text-gray-400">PM2.5</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {(85 + selectedHour * 1.8).toFixed(1)} µg/m³
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">
                    Moderate Air Quality
                  </p>
                  <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-1">
                    Sensitive individuals should limit outdoor activities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Time Series Control</h3>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>Next 48 Hours</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Hour {selectedHour} of 48
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({new Date(Date.now() + selectedHour * 3600000).toLocaleTimeString()})
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="47"
            value={selectedHour}
            onChange={(e) => setSelectedHour(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between mt-1 text-xs text-gray-500 dark:text-gray-400">
            <span>Now</span>
            <span>12h</span>
            <span>24h</span>
            <span>36h</span>
            <span>48h</span>
          </div>
        </div>

        <div className="h-48 bg-gray-50 dark:bg-gray-900 rounded-lg p-4 flex items-end justify-between gap-1">
          {hours.map((hour) => {
            const value = 100 + hour * 2;
            const maxValue = 200;
            const height = (value / maxValue) * 100;
            const isSelected = hour === selectedHour;

            return (
              <div
                key={hour}
                className="flex-1 flex flex-col items-center gap-1 cursor-pointer group"
                onClick={() => setSelectedHour(hour)}
              >
                <div
                  className={`w-full rounded-t transition-all ${
                    isSelected
                      ? 'bg-blue-600'
                      : value < 100
                      ? 'bg-green-500 group-hover:bg-green-600'
                      : value < 150
                      ? 'bg-yellow-500 group-hover:bg-yellow-600'
                      : 'bg-red-500 group-hover:bg-red-600'
                  }`}
                  style={{ height: `${height}%` }}
                  title={`Hour ${hour}: ${value.toFixed(0)} µg/m³`}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Peak Hours</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-red-900 dark:text-red-300">Morning Peak</p>
                <p className="text-xs text-red-700 dark:text-red-400">8:00 AM - 10:00 AM</p>
              </div>
              <span className="text-lg font-bold text-red-600 dark:text-red-400">185</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-orange-900 dark:text-orange-300">Evening Peak</p>
                <p className="text-xs text-orange-700 dark:text-orange-400">6:00 PM - 8:00 PM</p>
              </div>
              <span className="text-lg font-bold text-orange-600 dark:text-orange-400">165</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Best Times</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-green-900 dark:text-green-300">Early Morning</p>
                <p className="text-xs text-green-700 dark:text-green-400">5:00 AM - 7:00 AM</p>
              </div>
              <span className="text-lg font-bold text-green-600 dark:text-green-400">95</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div>
                <p className="text-sm font-medium text-green-900 dark:text-green-300">Late Night</p>
                <p className="text-xs text-green-700 dark:text-green-400">11:00 PM - 1:00 AM</p>
              </div>
              <span className="text-lg font-bold text-green-600 dark:text-green-400">88</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Forecast Accuracy</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Next 12h</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">92%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">12-24h</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">85%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">24-48h</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">78%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
