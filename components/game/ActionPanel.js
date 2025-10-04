import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Sprout, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ActionPanel({ onAction, disabled }) {
  const actions = [
    {
      id: 'irrigate',
      icon: Droplets,
      label: 'Irrigate',
      description: 'Add water to increase soil moisture',
      color: 'from-blue-500 to-cyan-600',
      hoverColor: 'hover:from-blue-600 hover:to-cyan-700'
    },
    {
      id: 'fertilize',
      icon: Sprout,
      label: 'Fertilize',
      description: 'Boost crop growth with nutrients',
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'hover:from-green-600 hover:to-emerald-700'
    },
    {
      id: 'rest',
      icon: Coffee,
      label: 'Rest',
      description: 'Let nature take its course',
      color: 'from-amber-500 to-orange-600',
      hoverColor: 'hover:from-amber-600 hover:to-orange-700'
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">Your Action This Week</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action, index) => (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: disabled ? 1 : 1.05 }}
            whileTap={{ scale: disabled ? 1 : 0.95 }}
          >
            <Card 
              className={`cursor-pointer border-2 hover:shadow-xl transition-all duration-300 ${
                disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-gray-300'
              }`}
              onClick={() => !disabled && onAction(action.id)}
            >
              <CardContent className="p-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-lg`}>
                  <action.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 text-center mb-2">
                  {action.label}
                </h4>
                <p className="text-sm text-gray-600 text-center">
                  {action.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-blue-700">💡 Tip:</span> Consider the current climate data before making your decision. Too much or too little of any resource can harm your crops!
        </p>
      </div>
    </div>
  );
}