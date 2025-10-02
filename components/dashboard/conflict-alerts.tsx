"use client"

import { motion } from 'framer-motion';
import {
  TriangleAlert as AlertTriangle,
  CircleCheck as CheckCircle,
  CircleAlert,
  CircleX,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Train, JobCard } from '@/lib/types';

interface ConflictAlertsProps {
  trains: Train[];
  jobCards: JobCard[];
}

interface Alert {
  id: string;
  severity: 'safe' | 'warning' | 'critical';
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function ConflictAlerts({ trains, jobCards }: ConflictAlertsProps) {
  const alerts: Alert[] = [];

  const criticalTrains = trains.filter(
    t => t.fitnessStatus.includes('Poor') || t.mileage > 70000
  );
  if (criticalTrains.length > 0) {
    alerts.push({
      id: 'critical-fitness',
      severity: 'critical',
      title: `${criticalTrains.length} Train(s) Need Immediate Attention`,
      description: `Critical fitness or high mileage detected: ${criticalTrains.map(t => t.trainId).join(', ')}`,
      icon: <CircleX className="h-5 w-5" />,
    });
  }

  const highPriorityJobs = jobCards.filter(
    j => j.priority === 'High' && j.status === 'Pending'
  );
  if (highPriorityJobs.length > 0) {
    alerts.push({
      id: 'high-priority-jobs',
      severity: 'warning',
      title: `${highPriorityJobs.length} High Priority Job Card(s) Pending`,
      description: `Urgent tasks require immediate assignment and completion.`,
      icon: <AlertTriangle className="h-5 w-5" />,
    });
  }

  const cleaningNeeded = trains.filter(t => t.cleaningStatus.includes('Needs'));
  if (cleaningNeeded.length > 2) {
    alerts.push({
      id: 'cleaning-backlog',
      severity: 'warning',
      title: `${cleaningNeeded.length} Trains Need Cleaning`,
      description: `Cleaning backlog detected. Consider scheduling cleaning operations.`,
      icon: <CircleAlert className="h-5 w-5" />,
    });
  }

  const runningTrains = trains.filter(t => t.status === 'Run');
  const standbyTrains = trains.filter(t => t.status === 'Standby');
  if (standbyTrains.length >= 3) {
    alerts.push({
      id: 'standby-capacity',
      severity: 'safe',
      title: 'Adequate Reserve Capacity',
      description: `${standbyTrains.length} trains on standby. System has good backup capacity.`,
      icon: <CheckCircle className="h-5 w-5" />,
    });
  }

  if (runningTrains.length >= trains.length * 0.4) {
    alerts.push({
      id: 'fleet-operational',
      severity: 'safe',
      title: 'Fleet Operational Status: Good',
      description: `${runningTrains.length} of ${trains.length} trains actively running. Operations normal.`,
      icon: <CheckCircle className="h-5 w-5" />,
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      id: 'no-alerts',
      severity: 'safe',
      title: 'All Systems Normal',
      description: 'No conflicts or issues detected. All operations running smoothly.',
      icon: <CheckCircle className="h-5 w-5" />,
    });
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'safe':
        return {
          bg: 'bg-[#38B000]/20 border-[#38B000]/40 hover:bg-[#38B000]/30',
          text: 'text-[#38B000]',
          badge: 'bg-[#38B000]/30 text-white border-[#38B000]/50',
        };
      case 'warning':
        return {
          bg: 'bg-[#FFD60A]/20 border-[#FFD60A]/40 hover:bg-[#FFD60A]/30',
          text: 'text-[#FFD60A]',
          badge: 'bg-[#FFD60A]/30 text-white border-[#FFD60A]/50',
        };
      case 'critical':
        return {
          bg: 'bg-[#FF4747]/20 border-[#FF4747]/40 hover:bg-[#FF4747]/30',
          text: 'text-[#FF4747]',
          badge: 'bg-[#FF4747]/30 text-white border-[#FF4747]/50',
        };
      default:
        return {
          bg: 'bg-slate-700/20 border-slate-500/40 hover:bg-slate-700/30',
          text: 'text-slate-400',
          badge: 'bg-slate-500/30 text-slate-300 border-slate-500/50',
        };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="border border-white/10 bg-gradient-to-br from-[#131F30]/95 to-[#1B263B]/95 backdrop-blur-xl overflow-hidden rounded-xl shadow-lg h-full">
        <div className="p-5 border-b border-white/10 bg-gradient-to-r from-[#1B263B] to-[#162030]">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 shadow-md">
              <AlertTriangle className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Conflict Alerts</h2>
              <p className="text-xs text-gray-300">Real-time system health monitoring</p>
            </div>
          </div>
        </div>

        <div className="p-5 bg-[#131F30]/50 space-y-3 max-h-[600px] overflow-y-auto">
          {alerts.map((alert, index) => {
            const colors = getSeverityColor(alert.severity);
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-lg border ${colors.bg} transition-all cursor-default`}
              >
                <div className="flex items-start gap-3">
                  <div className={colors.text}>
                    {alert.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-white font-semibold text-sm">{alert.title}</h3>
                      <Badge className={`${colors.badge} border text-xs uppercase`}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      {alert.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
}
