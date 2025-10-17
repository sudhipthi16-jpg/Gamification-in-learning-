
import React from 'react';

interface BadgeDisplayProps {
  name: string;
}

const BadgeDisplay: React.FC<BadgeDisplayProps> = ({ name }) => {
  return (
    <div className="bg-amber-500/10 text-amber-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-amber-500/30">
      {name}
    </div>
  );
};

export default BadgeDisplay;
