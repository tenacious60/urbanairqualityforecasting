export interface ForecastData {
  timestamp: string;
  no2: number;
  o3: number;
  aqiLevel: 'Good' | 'Moderate' | 'Poor' | 'Severe';
}

export interface HourlyForecast {
  hour: string;
  level: 'Good' | 'Moderate' | 'Poor' | 'Severe';
  no2Value: number;
  o3Value: number;
}

export interface HealthAdvisory {
  group: string;
  icon: string;
  advisories: {
    text: string;
    severity: 'safe' | 'caution' | 'avoid';
  }[];
}

export interface PolicyRecommendation {
  type: string;
  icon: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  impact: string;
}

export interface Alert {
  type: 'peak' | 'hazardous' | 'wind';
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface UserPreferences {
  language: string;
  theme: 'light' | 'dark';
  unitsGas: string;
  unitsTemp: string;
  unitsWind: string;
  notifyHealthAlerts: boolean;
  notifyPolicyUpdates: boolean;
  notifyForecastWarnings: boolean;
  dashboardWidgets: {
    healthIndex: boolean;
    aqiMonitor: boolean;
    gasLevels: boolean;
    windDirection: boolean;
    forecastMap: boolean;
  };
  dataRefreshInterval: string;
}
