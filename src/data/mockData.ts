import { ForecastData, HourlyForecast, HealthAdvisory, PolicyRecommendation, Alert } from '../types';

export const generate48HourForecast = (): ForecastData[] => {
  const forecasts: ForecastData[] = [];
  const now = new Date();

  for (let i = 0; i < 48; i++) {
    const timestamp = new Date(now.getTime() + i * 60 * 60 * 1000);
    const hour = timestamp.getHours();

    let no2 = 80 + Math.sin(i * 0.3) * 40 + Math.random() * 30;
    let o3 = 50 + Math.cos(i * 0.4) * 30 + Math.random() * 20;

    if (hour >= 7 && hour <= 10) {
      no2 += 60;
    }
    if (hour >= 14 && hour <= 17) {
      o3 += 40;
    }

    let aqiLevel: 'Good' | 'Moderate' | 'Poor' | 'Severe' = 'Good';
    const maxValue = Math.max(no2, o3);
    if (maxValue > 200) aqiLevel = 'Severe';
    else if (maxValue > 150) aqiLevel = 'Poor';
    else if (maxValue > 100) aqiLevel = 'Moderate';

    forecasts.push({
      timestamp: timestamp.toISOString(),
      no2: Math.round(no2),
      o3: Math.round(o3),
      aqiLevel
    });
  }

  return forecasts;
};

export const getHourlyBreakdown = (): HourlyForecast[] => {
  const hours = ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '00:00', '03:00'];
  const levels: ('Good' | 'Moderate' | 'Poor' | 'Severe')[] = ['Good', 'Moderate', 'Poor', 'Severe', 'Moderate', 'Good', 'Good', 'Moderate'];
  const no2Values = [45, 120, 180, 220, 95, 65, 40, 75];
  const o3Values = [30, 85, 140, 160, 110, 70, 35, 60];

  return hours.map((hour, i) => ({
    hour,
    level: levels[i],
    no2Value: no2Values[i],
    o3Value: o3Values[i]
  }));
};

export const healthAdvisories: HealthAdvisory[] = [
  {
    group: 'Children',
    icon: 'baby',
    advisories: [
      { text: 'Avoid outdoor play 8-10 AM tomorrow', severity: 'avoid' },
      { text: 'Safe playtime: 6-7 AM, 3-5 PM', severity: 'safe' }
    ]
  },
  {
    group: 'Elderly',
    icon: 'users',
    advisories: [
      { text: 'Carry medication during high AQI', severity: 'caution' },
      { text: 'Avoid exposure 8-10 AM tomorrow', severity: 'avoid' }
    ]
  },
  {
    group: 'Asthma Patients',
    icon: 'activity',
    advisories: [
      { text: 'Keep inhaler ready at all times', severity: 'caution' },
      { text: 'Critical: Avoid 7-9 AM tomorrow', severity: 'avoid' }
    ]
  },
  {
    group: 'Athletes',
    icon: 'zap',
    advisories: [
      { text: 'Best training: 5-7 PM today', severity: 'safe' },
      { text: 'Cancel morning workout tomorrow', severity: 'avoid' }
    ]
  },
  {
    group: 'Outdoor Workers',
    icon: 'hard-hat',
    advisories: [
      { text: 'Mandatory N95 masks 8-10 AM', severity: 'caution' },
      { text: 'Take frequent breaks during peaks', severity: 'caution' }
    ]
  },
  {
    group: 'General Public',
    icon: 'users',
    advisories: [
      { text: 'Keep windows closed 8-10 AM', severity: 'caution' },
      { text: 'Use masks during commute', severity: 'caution' }
    ]
  }
];

export const policyRecommendations: PolicyRecommendation[] = [
  {
    type: 'traffic',
    icon: 'car',
    title: 'Traffic Restriction',
    description: 'Recommend odd-even scheme tomorrow 6-11 AM in East Delhi',
    priority: 'High',
    impact: '25%'
  },
  {
    type: 'school',
    icon: 'school',
    title: 'School Advisory',
    description: 'Issue health advisory for 150 schools in affected zones',
    priority: 'Medium',
    impact: '45K children'
  },
  {
    type: 'firecracker',
    icon: 'sparkles',
    title: 'Firecracker Ban',
    description: 'Enforce strict ban on fireworks during peak pollution hours',
    priority: 'High',
    impact: '15%'
  }
];

export const criticalAlerts: Alert[] = [
  {
    type: 'peak',
    title: 'High NO₂ Alert',
    message: 'Expected tomorrow 8-10 AM',
    severity: 'critical'
  },
  {
    type: 'wind',
    title: 'Wind Pattern Change',
    message: 'Affecting pollutant dispersion',
    severity: 'warning'
  }
];

export const timelineData = (): { time: string; status: 'safe' | 'caution' | 'avoid' }[] => {
  const today = [
    { time: '06:00', status: 'safe' as const },
    { time: '07:00', status: 'safe' as const },
    { time: '08:00', status: 'avoid' as const },
    { time: '09:00', status: 'avoid' as const },
    { time: '10:00', status: 'avoid' as const },
    { time: '11:00', status: 'caution' as const },
    { time: '12:00', status: 'caution' as const },
    { time: '13:00', status: 'caution' as const },
    { time: '14:00', status: 'caution' as const },
    { time: '15:00', status: 'safe' as const },
    { time: '16:00', status: 'safe' as const },
    { time: '17:00', status: 'safe' as const }
  ];

  const tomorrow = [
    { time: '06:00', status: 'safe' as const },
    { time: '07:00', status: 'caution' as const },
    { time: '08:00', status: 'avoid' as const },
    { time: '09:00', status: 'avoid' as const },
    { time: '10:00', status: 'avoid' as const },
    { time: '11:00', status: 'caution' as const },
    { time: '12:00', status: 'safe' as const },
    { time: '13:00', status: 'safe' as const },
    { time: '14:00', status: 'safe' as const },
    { time: '15:00', status: 'safe' as const },
    { time: '16:00', status: 'safe' as const },
    { time: '17:00', status: 'safe' as const }
  ];

  return [...today, ...tomorrow];
};
