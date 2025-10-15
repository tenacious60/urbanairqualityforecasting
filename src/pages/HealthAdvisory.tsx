import { Heart, Users, Baby, Activity, AlertTriangle, Shield, Wind, TrendingDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { supabase } from '../utils/supabase';

interface Advisory {
  id: string;
  cohort: string;
  title: string;
  message: string;
  severity: string;
  timestamp: string;
  aqi_level: string;
}

export default function HealthAdvisory() {
  const { selectedCohort, setSelectedCohort } = useApp();
  const [advisories, setAdvisories] = useState<Advisory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdvisories();
  }, [selectedCohort]);

  const loadAdvisories = async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('health_advisories')
        .select('*')
        .eq('advisory_type', selectedCohort)
        .order('timestamp', { ascending: false });

      if (data && data.length > 0) {
        setAdvisories(data.map(d => ({
          id: d.id,
          cohort: d.advisory_type,
          title: getAdvisoryTitle(d.aqi_level, d.advisory_type),
          message: d.message,
          severity: d.severity,
          timestamp: d.timestamp,
          aqi_level: d.aqi_level
        })));
      } else {
        setAdvisories(getMockAdvisories(selectedCohort));
      }
    } catch (error) {
      console.error('Error loading advisories:', error);
      setAdvisories(getMockAdvisories(selectedCohort));
    } finally {
      setLoading(false);
    }
  };

  const getAdvisoryTitle = (aqiLevel: string, cohort: string) => {
    const cohortNames: Record<string, string> = {
      'general_public': 'General Public',
      'sensitive_groups': 'Sensitive Groups',
      'children': 'Children',
      'elderly': 'Elderly',
      'athletes': 'Athletes'
    };
    return `${aqiLevel} Air Quality - ${cohortNames[cohort] || cohort}`;
  };

  const getMockAdvisories = (cohort: string): Advisory[] => {
    const baseAdvisories = {
      'general_public': [
        {
          id: '1',
          cohort: 'general_public',
          title: 'Moderate Air Quality Alert',
          message: 'Air quality is acceptable for most individuals. However, sensitive people may experience minor breathing discomfort.',
          severity: 'low',
          timestamp: new Date().toISOString(),
          aqi_level: 'Moderate'
        },
        {
          id: '2',
          cohort: 'general_public',
          title: 'Outdoor Activity Guidelines',
          message: 'Regular outdoor activities are safe. Stay hydrated and take breaks if needed.',
          severity: 'low',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          aqi_level: 'Moderate'
        }
      ],
      'sensitive_groups': [
        {
          id: '1',
          cohort: 'sensitive_groups',
          title: 'Elevated Risk for Sensitive Individuals',
          message: 'People with respiratory conditions should reduce prolonged outdoor exertion. Keep rescue inhalers handy.',
          severity: 'medium',
          timestamp: new Date().toISOString(),
          aqi_level: 'Unhealthy for Sensitive Groups'
        },
        {
          id: '2',
          cohort: 'sensitive_groups',
          title: 'Indoor Air Quality Recommendations',
          message: 'Use air purifiers indoors. Keep windows closed during peak pollution hours (7-10 AM, 6-9 PM).',
          severity: 'medium',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          aqi_level: 'Unhealthy for Sensitive Groups'
        }
      ],
      'children': [
        {
          id: '1',
          cohort: 'children',
          title: 'School Outdoor Activities Advisory',
          message: 'Limit outdoor playtime to 30 minutes. Indoor activities recommended during peak pollution hours.',
          severity: 'medium',
          timestamp: new Date().toISOString(),
          aqi_level: 'Moderate'
        }
      ],
      'elderly': [
        {
          id: '1',
          cohort: 'elderly',
          title: 'Senior Citizens Health Alert',
          message: 'Avoid outdoor activities during morning and evening hours. Stay indoors with air conditioning or air purifiers.',
          severity: 'high',
          timestamp: new Date().toISOString(),
          aqi_level: 'Unhealthy'
        }
      ],
      'athletes': [
        {
          id: '1',
          cohort: 'athletes',
          title: 'Training Schedule Adjustment',
          message: 'Shift outdoor training to early morning (5-7 AM) when air quality is best. Consider indoor alternatives.',
          severity: 'medium',
          timestamp: new Date().toISOString(),
          aqi_level: 'Moderate'
        }
      ]
    };

    return baseAdvisories[cohort as keyof typeof baseAdvisories] || baseAdvisories['general_public'];
  };

  const cohorts = [
    { id: 'general_public', name: 'General Public', icon: Users },
    { id: 'sensitive_groups', name: 'Sensitive Groups', icon: Heart },
    { id: 'children', name: 'Children', icon: Baby },
    { id: 'elderly', name: 'Elderly', icon: Shield },
    { id: 'athletes', name: 'Athletes', icon: Activity }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'medium': return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'high': return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      default: return 'bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-700';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return TrendingDown;
      case 'medium': return Wind;
      case 'high': return AlertTriangle;
      default: return AlertTriangle;
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Health Advisory
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Personalized health recommendations based on current air quality
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 mb-6 md:mb-8">
        {cohorts.map(cohort => {
          const Icon = cohort.icon;
          const isSelected = selectedCohort === cohort.id;
          return (
            <button
              key={cohort.id}
              onClick={() => setSelectedCohort(cohort.id)}
              className={`p-4 rounded-xl border-2 transition-all ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <Icon className={`w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 ${
                isSelected ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
              }`} />
              <p className={`text-xs md:text-sm font-medium text-center ${
                isSelected ? 'text-blue-900 dark:text-blue-200' : 'text-gray-700 dark:text-gray-300'
              }`}>
                {cohort.name}
              </p>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {advisories.map((advisory) => {
            const SeverityIcon = getSeverityIcon(advisory.severity);
            return (
              <div
                key={advisory.id}
                className={`p-4 md:p-6 rounded-xl border ${getSeverityColor(advisory.severity)}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${
                    advisory.severity === 'low' ? 'bg-green-100 dark:bg-green-900/30' :
                    advisory.severity === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                    'bg-red-100 dark:bg-red-900/30'
                  }`}>
                    <SeverityIcon className={`w-6 h-6 ${
                      advisory.severity === 'low' ? 'text-green-600 dark:text-green-400' :
                      advisory.severity === 'medium' ? 'text-yellow-600 dark:text-yellow-400' :
                      'text-red-600 dark:text-red-400'
                    }`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`text-lg font-semibold ${
                        advisory.severity === 'low' ? 'text-green-800 dark:text-green-300' :
                        advisory.severity === 'medium' ? 'text-yellow-800 dark:text-yellow-300' :
                        'text-red-800 dark:text-red-300'
                      }`}>
                        {advisory.title}
                      </h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        advisory.severity === 'low' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                        advisory.severity === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
                        'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                      }`}>
                        {advisory.severity.toUpperCase()}
                      </span>
                    </div>

                    <p className={`text-sm mb-3 ${
                      advisory.severity === 'low' ? 'text-green-700 dark:text-green-200' :
                      advisory.severity === 'medium' ? 'text-yellow-700 dark:text-yellow-200' :
                      'text-red-700 dark:text-red-200'
                    }`}>
                      {advisory.message}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
                      <span>AQI: {advisory.aqi_level}</span>
                      <span>•</span>
                      <span>{new Date(advisory.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
