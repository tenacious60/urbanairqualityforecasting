import { MapPin } from 'lucide-react';

interface HeatMapProps {
  title: string;
  data?: Array<{
    lat: number;
    lng: number;
    value: number;
    label?: string;
  }>;
  height?: string;
  showLegend?: boolean;
}

export default function HeatMap({ title, data = [], height = 'h-80', showLegend = true }: HeatMapProps) {
  const getColor = (value: number) => {
    if (value < 50) return 'bg-green-500';
    if (value < 100) return 'bg-yellow-500';
    if (value < 150) return 'bg-orange-500';
    if (value < 200) return 'bg-red-500';
    return 'bg-purple-500';
  };

  const getIntensity = (value: number) => {
    const opacity = Math.min(value / 200, 1);
    return opacity;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
        {showLegend && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-600 dark:text-gray-400">AQI:</span>
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 bg-green-500 rounded"></span>
              <span className="text-gray-600 dark:text-gray-400">Good</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 bg-yellow-500 rounded"></span>
              <span className="text-gray-600 dark:text-gray-400">Moderate</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 bg-orange-500 rounded"></span>
              <span className="text-gray-600 dark:text-gray-400">USG</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-3 h-3 bg-red-500 rounded"></span>
              <span className="text-gray-600 dark:text-gray-400">Unhealthy</span>
            </div>
          </div>
        )}
      </div>

      <div className={`bg-gray-100 dark:bg-gray-900 rounded-lg ${height} relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <MapPin className="w-16 h-16 text-gray-400 dark:text-gray-600" />
        </div>

        {data.length > 0 && data.map((point, idx) => (
          <div
            key={idx}
            className={`absolute w-16 h-16 rounded-full blur-2xl ${getColor(point.value)}`}
            style={{
              left: `${(point.lng + 77.5) * 20}%`,
              top: `${(28.7 - point.lat) * 20}%`,
              opacity: getIntensity(point.value),
            }}
          />
        ))}

        {data.length > 0 && data.map((point, idx) => (
          <div
            key={`marker-${idx}`}
            className="absolute"
            style={{
              left: `${(point.lng + 77.5) * 20}%`,
              top: `${(28.7 - point.lat) * 20}%`,
            }}
          >
            <div className="relative group">
              <div className={`w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${getColor(point.value)}`}></div>
              {point.label && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {point.label}: {point.value} AQI
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="absolute bottom-2 left-2 right-2 flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>Delhi NCR</span>
          <span>Live Data</span>
        </div>
      </div>
    </div>
  );
}
