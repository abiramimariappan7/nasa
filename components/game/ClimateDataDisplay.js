import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Thermometer, Droplets, Sun } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ClimateDataDisplay({ climateData, week }) {
  if (!climateData) return null;

  const dataCards = [
    {
      icon: Cloud,
      label: 'Rainfall',
      value: `${climateData.rainfall.toFixed(1)} mm`,
      color: 'from-blue-400 to-blue-600',
      bg: 'bg-blue-50'
    },
    {
      icon: Thermometer,
      label: 'Temperature',
      value: `${climateData.temperature.toFixed(1)}°C`,
      color: 'from-orange-400 to-red-600',
      bg: 'bg-orange-50'
    },
    {
      icon: Droplets,
      label: 'Soil Moisture',
      value: `${climateData.soilMoisture.toFixed(0)}%`,
      color: 'from-emerald-400 to-teal-600',
      bg: 'bg-emerald-50'
    },
    {
      icon: Sun,
      label: 'Irradiance',
      value: `${climateData.irradiance.toFixed(1)} MJ/m²`,
      color: 'from-yellow-400 to-amber-600',
      bg: 'bg-yellow-50'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">Week {week} Climate Data</h3>
        <div className="text-xs text-gray-500 bg-white px-3 py-1 rounded-full border">
          NASA POWER API
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {dataCards.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`${item.bg} border-none shadow-lg hover:shadow-xl transition-shadow`}>
              <CardContent className="p-4">
                <div className={`w-10 h-10 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-3`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {item.value}
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  {item.label}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}