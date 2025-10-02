"use client"

import { motion } from 'framer-motion';
import { Brain as Train, CircleCheck as CheckCircle, Pause, Wrench } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Train as TrainType } from '@/lib/types';

interface TrainStatusOverviewProps {
  trains: TrainType[];
}

export function TrainStatusOverview({ trains }: TrainStatusOverviewProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Run':
        return <CheckCircle className="h-4 w-4" />;
      case 'Standby':
        return <Pause className="h-4 w-4" />;
      case 'Maintenance':
        return <Wrench className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Run':
        return 'bg-[#38B000]/30 text-white border-[#38B000]/50';
      case 'Standby':
        return 'bg-[#FFD60A]/30 text-white border-[#FFD60A]/50';
      case 'Maintenance':
        return 'bg-[#FF4747]/30 text-white border-[#FF4747]/50';
      default:
        return 'bg-slate-500/30 text-slate-300 border-slate-500/50';
    }
  };

  const getReasonTag = (train: TrainType) => {
    if (train.fitnessStatus.includes('Poor') || train.fitnessStatus.includes('Requires')) {
      return { label: 'Fitness', color: 'bg-red-500/30 text-red-200 border-red-400/50' };
    }
    if (train.cleaningStatus.includes('Needs')) {
      return { label: 'Cleaning', color: 'bg-yellow-500/30 text-yellow-200 border-yellow-400/50' };
    }
    if (train.brandingStatus !== 'Complete') {
      return { label: 'Branding', color: 'bg-blue-500/30 text-blue-200 border-blue-400/50' };
    }
    if (train.mileage > 60000) {
      return { label: 'Mileage', color: 'bg-orange-500/30 text-orange-200 border-orange-400/50' };
    }
    return null;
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
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 shadow-md">
              <Train className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Train Operations Overview</h2>
              <p className="text-xs text-gray-300">Current fleet status and operational details</p>
            </div>
          </div>
        </div>

        <div className="p-5 bg-[#131F30]/50 overflow-x-auto max-h-[600px] overflow-y-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-[#1B263B] z-10">
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-white font-semibold">Train ID</TableHead>
                <TableHead className="text-white font-semibold">Status</TableHead>
                <TableHead className="text-white font-semibold">Mileage</TableHead>
                <TableHead className="text-white font-semibold">Reason/Tag</TableHead>
                <TableHead className="text-white font-semibold">Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {trains.map((train, index) => {
                const reasonTag = getReasonTag(train);
                return (
                  <motion.tr
                    key={train.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`border-white/10 hover:bg-white/5 transition-colors ${
                      index % 2 === 0 ? 'bg-[#1B263B]/40' : 'bg-[#131F30]/60'
                    }`}
                  >
                    <TableCell className="font-semibold text-cyan-400">
                      {train.trainId}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`${getStatusColor(train.status)} border flex items-center gap-1.5 w-fit`}
                      >
                        {getStatusIcon(train.status)}
                        {train.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-white font-medium">
                      {train.mileage.toLocaleString()} km
                    </TableCell>
                    <TableCell>
                      {reasonTag ? (
                        <Badge className={`${reasonTag.color} border text-xs`}>
                          {reasonTag.label}
                        </Badge>
                      ) : (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-gray-300 text-xs max-w-xs truncate">
                      {train.reasonNotes}
                    </TableCell>
                  </motion.tr>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </motion.div>
  );
}
