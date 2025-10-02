"use client"

import { motion } from 'framer-motion';
import {
  Users,
  DollarSign,
  Settings,
  Leaf,
} from 'lucide-react';
import { Card } from '@/components/ui/card';

export function DashboardFooter() {
  const impactAreas = [
    {
      icon: <Users className="h-5 w-5" />,
      label: 'Social Impact',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <DollarSign className="h-5 w-5" />,
      label: 'Economic Impact',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Settings className="h-5 w-5" />,
      label: 'Operational Impact',
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: <Leaf className="h-5 w-5" />,
      label: 'Environmental Impact',
      color: 'from-teal-500 to-green-500',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="mt-8"
    >
      <Card className="border border-white/10 bg-gradient-to-br from-[#131F30]/95 to-[#1B263B]/95 backdrop-blur-xl overflow-hidden rounded-xl shadow-lg">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-xl font-bold text-white mb-1">
                Smart India Hackathon 2025
              </h3>
              <p className="text-gray-300 text-sm">
                Team Garuda | Kochi Metro AI Train Planner
              </p>
            </div>

            <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4">
              {impactAreas.map((area, index) => (
                <motion.div
                  key={area.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-default"
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${area.color} shadow-md`}>
                    {area.icon}
                  </div>
                  <span className="text-xs text-gray-300 font-medium text-center whitespace-nowrap">
                    {area.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 text-center">
            <p className="text-xs text-gray-400">
              Intelligent train scheduling and resource optimization for metro operations
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
