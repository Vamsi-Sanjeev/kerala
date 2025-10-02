"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Brain as Train, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FestivalToggle } from '@/components/dashboard/festival-toggle';
import { useFestival } from '@/lib/festival-context';

export function DashboardHeader() {
  const router = useRouter();
  const { festivalMode } = useFestival();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-4"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <Train className="h-8 w-8 text-blue-400" />
          <h1 className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-3xl lg:text-4xl font-bold text-transparent">
            AI-Driven Train Induction Planner | Team Garuda
          </h1>
        </div>

        <motion.div
          className="flex flex-col items-center gap-1 px-6 py-3 rounded-xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-white/10 backdrop-blur-sm shadow-lg"
          animate={{
            boxShadow: [
              '0 4px 6px rgba(0, 0, 0, 0.1)',
              '0 8px 12px rgba(59, 130, 246, 0.15)',
              '0 4px 6px rgba(0, 0, 0, 0.1)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="text-cyan-400 font-semibold text-lg tracking-wide">
            {formatTime(currentTime)}
          </div>
          <div className="text-gray-300 text-xs">
            {formatDate(currentTime)}
          </div>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={() => router.push('/reports')}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg hover:shadow-xl transition-all"
          >
            <FileText className="h-4 w-4 mr-2" />
            View Reports
          </Button>
        </motion.div>
      </div>

      <div className="flex items-center justify-between">
        <FestivalToggle />

        {festivalMode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            className="px-4 py-2 rounded-lg bg-orange-500/20 border border-orange-400/40 backdrop-blur-sm"
          >
            <p className="text-orange-200 text-sm font-semibold">
              Festival Mode Active - Special scheduling applied
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
