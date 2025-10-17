import React from 'react';
import { PlayerStats, PerformanceMetric, Goal } from '../types';
import { 
  GamifyEdIcon, XPIcon, StreakIcon, BadgeIcon, SkillIcon, AccuracyIcon, CompletionIcon, AcademicIcon, GrowthIcon,
  MissionIcon, GoalInProgressIcon, GoalCompletedIcon
} from './Icons';
import BadgeDisplay from './BadgeDisplay';

interface ProfileCardProps {
  stats: PlayerStats;
}

const GoalDisplay: React.FC<{ goal: Goal }> = ({ goal }) => (
  <div className="flex items-start space-x-3">
    <div className="flex-shrink-0 pt-1">
      {goal.status === 'Completed' ? <GoalCompletedIcon /> : <GoalInProgressIcon />}
    </div>
    <p className={`text-sm ${goal.status === 'Completed' ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
      {goal.description}
    </p>
  </div>
);

const MetricDisplay: React.FC<{ icon: React.ReactNode; label: string; metric: PerformanceMetric; unit?: string; max?: number }> = ({ icon, label, metric, unit = '%', max = 100 }) => {
  const diff = metric.current - metric.previous;
  const progressPercentage = (metric.current / max) * 100;
  
  let diffColor = 'text-slate-500';
  if (diff > 0) diffColor = 'text-green-400';
  if (diff < 0) diffColor = 'text-red-400';

  return (
    <div className="flex items-center space-x-3">
      <div className="flex-shrink-0">{icon}</div>
      <div className="w-full">
        <div className="flex justify-between items-baseline">
          <p className="text-sm text-slate-300 font-medium">{label}</p>
          <div className="flex items-center">
            <p className="font-semibold text-white">{metric.current}{unit}</p>
            <p className={`text-xs font-mono ml-2 w-10 text-right ${diffColor}`}>
              {diff !== 0 ? `${diff > 0 ? '+' : ''}${diff}${unit}` : ''}
            </p>
          </div>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-1.5 mt-1">
          <div
            className="bg-gradient-to-r from-sky-500 to-cyan-400 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};


const ProfileCard: React.FC<ProfileCardProps> = ({ stats }) => {
  const level = Math.floor(stats.xp / 100) + 1;
  const xpForNextLevel = 100;
  const currentLevelXp = stats.xp % 100;
  const progressPercentage = (currentLevelXp / xpForNextLevel) * 100;

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 h-full flex flex-col space-y-6 border border-slate-700/50 shadow-lg overflow-y-auto">
      <div className="flex items-center space-x-4">
        <div className="hidden md:block bg-gradient-to-br from-purple-600 to-sky-500 p-2 rounded-lg">
          <GamifyEdIcon />
        </div>
        <div>
          <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-sky-400">
            Your Profile
          </h2>
          <p className="text-sm text-slate-400">Keep up the great work!</p>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-end mb-1">
          <span className="font-semibold text-lg text-white">Level {level}</span>
          <span className="text-xs text-slate-400 font-mono">
            {stats.xp} XP Total
          </span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-sky-500 to-cyan-400 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-right text-xs mt-1 text-slate-500">{xpForNextLevel - currentLevelXp} XP to next level</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-700/50 p-4 rounded-lg flex items-center space-x-3">
          <StreakIcon />
          <div>
            <p className="text-sm text-slate-400">Streak</p>
            <p className="text-lg font-bold">{stats.streak} Days</p>
          </div>
        </div>
         <div className="bg-slate-700/50 p-4 rounded-lg flex items-center space-x-3">
          <XPIcon />
          <div>
            <p className="text-sm text-slate-400">Total XP</p>
            <p className="text-lg font-bold">{stats.xp}</p>
          </div>
        </div>
      </div>
      
      <div>
        <h3 className="text-md font-semibold mb-3 flex items-center text-slate-300">
          <MissionIcon /> <span className="ml-2">Learning Missions</span>
        </h3>
        <div className="space-y-3">
          {stats.goals.length > 0 ? (
            stats.goals.map((goal) => <GoalDisplay key={goal.id} goal={goal} />)
          ) : (
            <p className="text-sm text-slate-500">Set a new goal in the chat!</p>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-md font-semibold mb-4 flex items-center text-slate-300">
         Skill Matrix
        </h3>
        <div className="space-y-4">
           <MetricDisplay icon={<SkillIcon />} label="Skill Dev." metric={stats.performance.skillDevelopment} />
           <MetricDisplay icon={<AccuracyIcon />} label="Accuracy" metric={stats.performance.accuracy} />
           <MetricDisplay icon={<CompletionIcon />} label="Completion" metric={stats.performance.completionRate} />
           <MetricDisplay icon={<AcademicIcon />} label="Academic" metric={stats.performance.academicPerformance} />
           <MetricDisplay icon={<GrowthIcon />} label="Growth" metric={stats.performance.growthMindset} unit="/10" max={10}/>
        </div>
      </div>

      <div>
        <h3 className="text-md font-semibold mb-3 flex items-center text-slate-300">
          <BadgeIcon /> <span className="ml-2">Achievements</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {stats.badges.length > 0 ? (
            stats.badges.map((badge, index) => (
              <BadgeDisplay key={index} name={badge} />
            ))
          ) : (
            <p className="text-sm text-slate-500">No badges earned yet. Keep going!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
