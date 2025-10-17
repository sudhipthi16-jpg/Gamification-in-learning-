import React, { useState } from 'react';
import ProfileCard from './components/ProfileCard';
import ChatWindow from './components/ChatWindow';
import { PlayerStats, Goal, PerformanceMetrics } from './types';

const initialStats: PlayerStats = {
  xp: 125,
  streak: 3,
  badges: ['Streak Starter'],
  goals: [
    { id: '1', description: 'Finish history essay', status: 'In Progress' },
    { id: '2', description: 'Learn React hooks', status: 'Completed' },
  ],
  performance: {
    skillDevelopment: { previous: 60, current: 65 },
    accuracy: { previous: 88, current: 90 },
    completionRate: { previous: 70, current: 70 },
    academicPerformance: { previous: 82, current: 85 },
    growthMindset: { previous: 7, current: 7 },
  },
};

const App: React.FC = () => {
  const [stats, setStats] = useState<PlayerStats>(initialStats);

  const parseAndUpdateStats = (botResponse: string) => {
    setStats(currentStats => {
      let newStats = JSON.parse(JSON.stringify(currentStats)); // Deep copy to avoid mutation issues
      let xpGained = 0;

      // Regex to find all command blocks
      const commandRegex = /\[(STATS_UPDATE|GOAL_NEW|GOAL_COMPLETE)\](\{.*?\})\[\/\1\]/g;
      let match;

      while ((match = commandRegex.exec(botResponse)) !== null) {
        const command = match[1];
        const payload = JSON.parse(match[2]);

        switch (command) {
          case 'STATS_UPDATE': {
            const newPerformance: PerformanceMetrics = { ...newStats.performance };
            for (const key in payload) {
              if (Object.prototype.hasOwnProperty.call(newStats.performance, key)) {
                const metricKey = key as keyof PerformanceMetrics;
                const oldValue = newStats.performance[metricKey].current;
                const newValue = payload[key];
                 newPerformance[metricKey] = {
                   previous: oldValue,
                   current: newValue,
                 };
              }
            }
            newStats.performance = newPerformance;
            break;
          }
          case 'GOAL_NEW': {
            const newGoal: Goal = {
              id: Date.now().toString(),
              description: payload.description,
              status: 'In Progress',
            };
            newStats.goals = [...newStats.goals, newGoal];
            break;
          }
          case 'GOAL_COMPLETE': {
             newStats.goals = newStats.goals.map(goal => 
              goal.description.toLowerCase() === payload.description.toLowerCase() && goal.status === 'In Progress'
                ? { ...goal, status: 'Completed' }
                : goal
            );
            xpGained += 250; // Award XP for completing a goal
            break;
          }
        }
      }
      
      // Calculate XP from performance changes
      for (const key in newStats.performance) {
        const metricKey = key as keyof PerformanceMetrics;
        const oldMetric = currentStats.performance[metricKey];
        const newMetric = newStats.performance[metricKey];
        const diff = newMetric.current - oldMetric.current;

        if (diff > 0) {
            switch(metricKey) {
                case 'skillDevelopment':
                case 'accuracy':
                    xpGained += diff * 10;
                    break;
                case 'completionRate':
                    xpGained += diff * 30;
                    break;
                case 'academicPerformance':
                    xpGained += diff * 40;
                    break;
                case 'growthMindset':
                    xpGained += diff * 40;
                    break;
            }
        }
      }

      if (xpGained > 0) {
        newStats.xp = newStats.xp + xpGained;
      }

      return newStats;
    });
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans">
      <main className="container mx-auto p-4 max-w-7xl h-screen">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
          <div className="md:col-span-1 h-full">
            <ProfileCard stats={stats} />
          </div>
          <div className="md:col-span-2 h-full">
            <ChatWindow onNewBotMessage={parseAndUpdateStats} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
