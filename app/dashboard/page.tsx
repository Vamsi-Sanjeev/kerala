"use client"

import { useState } from 'react';
import { motion } from 'framer-motion';
import { mockTrains, mockJobCards } from '@/lib/mock-data';
import type { Train as TrainType, JobCard } from '@/lib/types';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { SummaryCards } from '@/components/dashboard/summary-cards';
import { TrainStatusOverview } from '@/components/dashboard/train-status-overview';
import { ConflictAlerts } from '@/components/dashboard/conflict-alerts';
import { WhatIfSimulator } from '@/components/dashboard/what-if-simulator';
import { JobCardTable } from '@/components/dashboard/job-card-table';
import { ChartsSection } from '@/components/dashboard/charts-section';
import { TrainLineSimulation } from '@/components/dashboard/train-line-simulation';
import { AIPlanner } from '@/components/dashboard/ai-planner';
import { DashboardFooter } from '@/components/dashboard/dashboard-footer';
import { useFestival } from '@/lib/festival-context';

export default function DashboardPage() {
  const { festivalMode } = useFestival();
  const [trains, setTrains] = useState<TrainType[]>(mockTrains);
  const [jobCards, setJobCards] = useState<JobCard[]>(mockJobCards);
  const [simulatedTrains, setSimulatedTrains] = useState<TrainType[]>(mockTrains);
  const [autoRunAI, setAutoRunAI] = useState(false);

  const stats = {
    totalTrains: trains.length,
    activeTrains: trains.filter(t => t.status === 'Run').length,
    standbyTrains: trains.filter(t => t.status === 'Standby').length,
    maintenanceTrains: trains.filter(t => t.status === 'Maintenance').length,
    pendingJobCards: jobCards.filter(j => j.status === 'Pending').length,
  };


  const handleAddJobCard = () => {
    const newJobCard: JobCard = {
      id: `${jobCards.length + 1}`,
      jobCardId: `JC-${String(jobCards.length + 1).padStart(3, '0')}`,
      trainId: trains[0].trainId,
      taskType: 'Maintenance',
      priority: 'Medium',
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Pending',
      description: 'New task',
    };
    setJobCards([...jobCards, newJobCard]);
  };

  const handleDeleteJobCard = (id: string) => {
    setJobCards(jobCards.filter(jc => jc.id !== id));
  };

  const handleSimulationChange = (trainId: string, overrides: Partial<TrainType>) => {
    const updatedTrains = trains.map(train =>
      train.trainId === trainId ? { ...train, ...overrides } : train
    );
    setSimulatedTrains(updatedTrains);
    setAutoRunAI(true);
    setTimeout(() => setAutoRunAI(false), 100);
  };

  const handleResetSimulation = () => {
    setSimulatedTrains(trains);
    setAutoRunAI(false);
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden transition-all duration-700"
      style={{
        background: festivalMode
          ? 'linear-gradient(135deg, #1a0f0a 0%, #2d1810 25%, #1f1108 50%, #2a1a0f 75%, #1a0f0a 100%)'
          : 'linear-gradient(135deg, #0D1B2A 0%, #1B263B 50%, #0D1B2A 100%)',
      }}
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB4PSIyMCIgeT0iMzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuMDMiLz48Y2lyY2xlIGN4PSIzNSIgY3k9IjUwIiByPSI0IiBmaWxsPSIjZmZmIiBvcGFjaXR5PSIwLjAzIi8+PGNpcmNsZSBjeD0iNjUiIGN5PSI1MCIgcj0iNCIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iMC4wMyIvPjwvc3ZnPg==')] opacity-5"></div>

      {festivalMode && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5" />
        </motion.div>
      )}

      <div className="relative z-10 container mx-auto px-4 py-6 space-y-6 max-w-[1800px]">
        <DashboardHeader />

        <SummaryCards stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrainStatusOverview trains={trains} />
          </div>
          <div>
            <ConflictAlerts trains={trains} jobCards={jobCards} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WhatIfSimulator
            trains={trains}
            onSimulationChange={handleSimulationChange}
            onReset={handleResetSimulation}
          />
          <JobCardTable
            jobCards={jobCards}
            trains={trains}
            onAdd={handleAddJobCard}
            onDelete={handleDeleteJobCard}
          />
        </div>

        <ChartsSection trains={simulatedTrains} />

        <TrainLineSimulation />

        <AIPlanner trains={simulatedTrains} autoRun={autoRunAI} />

        <DashboardFooter />
      </div>
    </div>
  );
}
