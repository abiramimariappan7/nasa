import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Wheat, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function StartMenu({ onStartGame }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-yellow-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="inline-block mb-6"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <Sprout className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          
          <h1 className="text-6xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            EcoFarm
          </h1>
          <p className="text-xl text-gray-600 font-medium">Data-Driven Rice Farming</p>
          <p className="text-sm text-gray-500 mt-2 flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4" />
            Learn sustainable farming with real NASA climate data
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card className="cursor-pointer border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center" onClick={() => onStartGame('rice')}>
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sprout className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Rice Farming</h3>
                <p className="text-gray-600 mb-4">
                  Master the art of rice cultivation through 14 weeks of growth
                </p>
                <div className="inline-flex items-center gap-2 text-sm text-green-600 font-medium">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Available Now
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card className="cursor-not-allowed border-2 border-gray-200 opacity-60">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Wheat className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Wheat Farming</h3>
                <p className="text-gray-600 mb-4">
                  Coming soon! Explore wheat cultivation strategies
                </p>
                <div className="inline-flex items-center gap-2 text-sm text-gray-500 font-medium">
                  <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                  Coming Soon
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-green-100"
        >
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-green-600" />
            What You'll Learn
          </h4>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              <span>How temperature, rainfall, and soil moisture affect crop growth</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              <span>Sustainable irrigation and fertilization practices</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              <span>Consequences of overwatering and overfertilizing</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              <span>Real NASA climate data analysis for farming decisions</span>
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
}