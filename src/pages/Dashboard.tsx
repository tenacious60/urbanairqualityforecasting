import { Calendar, AlertTriangle, Wind, Thermometer, Droplets, Download, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { supabase } from '../utils/supabase';
import { generate48HourForecast, criticalAlerts } from '../data/mockData';
import HeatMap from '../components/HeatMap';
import { exportToCSV } from '../utils/exportData';

export default function Dashboard() {
  const { selectedState, setSelectedState } = useApp();
  const [forecastData, setForecastData] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, [selectedState]);

  const loadData = async () => {
    try {
      const { data: forecast } = await supabase
        .from('forecast_data')
        .select('*')
        .eq('state', selectedState)
        .gte('timestamp', new Date().toISOString())
        .order('timestamp', { ascending: true })
        .limit(48);

      const { data: alertsData } = await supabase
        .from('critical_alerts')
        .select('*')
        .eq('state', selectedState)
        .gte('start_time', new Date().toISOString())
        .order('start_time', { ascending: true });

      setForecastData(forecast || generate48HourForecast());
      setAlerts(alertsData || criticalAlerts);
    } catch (error) {
      console.error('Error loading data:', error);
      setForecastData(generate48HourForecast());
      setAlerts(criticalAlerts);
    }
  };

  const handleExport = () => {
    exportToCSV(forecastData, `air_quality_${selectedState}_${new Date().toISOString().split('T')[0]}`);
  };

  const states = ['Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai', 'Hyderabad'];

  const heatmapData = [
    { lat: 28.7, lng: 77.1, value: 165, label: 'Central Delhi' },
    { lat: 28.65, lng: 77.2, value: 145, label: 'South Delhi' },
    { lat: 28.75, lng: 77.15, value: 185, label: 'North Delhi' },
    { lat: 28.68, lng: 77.05, value: 125, label: 'West Delhi' },
    { lat: 28.72, lng: 77.25, value: 155, label: 'East Delhi' },
  ];

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Air Quality Forecasting System
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Real-time air quality monitoring and forecasting for {selectedState}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
              <MapPin className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-transparent border-none outline-none text-sm font-medium text-gray-900 dark:text-gray-100"
              >
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
              <Calendar className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <input
                type="date"
                defaultValue={new Date().toISOString().split('T')[0]}
                className="bg-transparent border-none outline-none text-sm font-medium text-gray-900 dark:text-gray-100"
              />
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <HeatMap
            title={`${selectedState} Pollution Heatmap`}
            data={heatmapData}
            height="h-96"
          />
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Hourly Forecasts</h3>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">NO₂ Levels</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">µg/m³</span>
              </div>
              <div className="h-24 bg-gray-50 dark:bg-gray-900 rounded-lg flex items-end justify-around p-2">
                <div className="w-1 bg-orange-500 rounded-t" style={{ height: '60%' }}></div>
                <div className="w-1 bg-orange-500 rounded-t" style={{ height: '80%' }}></div>
                <div className="w-1 bg-red-500 rounded-t" style={{ height: '95%' }}></div>
                <div className="w-1 bg-red-500 rounded-t" style={{ height: '90%' }}></div>
                <div className="w-1 bg-orange-500 rounded-t" style={{ height: '70%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">O₃ Levels</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">µg/m³</span>
              </div>
              <div className="h-24 bg-gray-50 dark:bg-gray-900 rounded-lg flex items-end justify-around p-2">
                <div className="w-1 bg-green-500 rounded-t" style={{ height: '50%' }}></div>
                <div className="w-1 bg-green-500 rounded-t" style={{ height: '65%' }}></div>
                <div className="w-1 bg-yellow-500 rounded-t" style={{ height: '75%' }}></div>
                <div className="w-1 bg-green-500 rounded-t" style={{ height: '60%' }}></div>
                <div className="w-1 bg-green-500 rounded-t" style={{ height: '55%' }}></div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Health Advisory</h3>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-300">Moderate Risk</p>
                  <p className="text-xs text-yellow-700 dark:text-yellow-400 mt-1">Air quality acceptable for most people</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800 dark:text-red-300">Tomorrow Alert</p>
                  <p className="text-xs text-red-700 dark:text-red-400 mt-1">Severe AQI expected in East {selectedState} morning</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Comparative Trends</h3>
          <div className="flex items-end justify-around h-48 bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-32 bg-blue-200 dark:bg-blue-900 rounded-t-lg"></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Today</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-20 h-40 bg-red-200 dark:bg-red-900 rounded-t-lg"></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Tomorrow</span>
            </div>
          </div>
          <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-3">Today vs Tomorrow AQI</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Contributing Factors</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <Wind className="w-4 h-4" />
                  Wind Speed
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <Thermometer className="w-4 h-4" />
                  Temperature
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <Droplets className="w-4 h-4" />
                  Humidity
                </span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Critical Alerts</h3>
          <div className="space-y-3">
            {alerts.slice(0, 3).map((alert, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-900 dark:text-red-300">{alert.title}</p>
                  <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
