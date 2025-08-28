
import React from 'react';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, Minus, Clock } from 'lucide-react';

interface QuickActionsProps {
  onActionSelect: (action: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onActionSelect }) => {
  const quickActions = [
    {
      id: 'better',
      label: 'Feeling better',
      icon: <TrendingUp size={16} />,
      color: 'bg-health-success/10 text-health-success border-health-success/20 hover:bg-health-success/20'
    },
    {
      id: 'same',
      label: 'Same as yesterday',
      icon: <Minus size={16} />,
      color: 'bg-health-secondary/10 text-health-secondary border-health-secondary/20 hover:bg-health-secondary/20'
    },
    {
      id: 'worse',
      label: 'Feeling worse',
      icon: <TrendingDown size={16} />,
      color: 'bg-health-warning/10 text-health-warning border-health-warning/20 hover:bg-health-warning/20'
    },
    {
      id: 'later',
      label: 'Check in later',
      icon: <Clock size={16} />,
      color: 'bg-health-surface text-health-surface-foreground border-health-surface hover:bg-health-surface/80'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {quickActions.map((action) => (
          <Button
            key={action.id}
            variant="outline"
            size="sm"
            className={`${action.color} transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]`}
            onClick={() => onActionSelect(action.label)}
          >
            <div className="flex items-center space-x-2">
              {action.icon}
              <span className="text-xs font-medium">{action.label}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};
