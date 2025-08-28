
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  MessageCircle, 
  BarChart3, 
  Calendar, 
  User, 
  Settings,
  Heart
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface HealthNavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const HealthNavigation: React.FC<HealthNavigationProps> = ({
  activeView,
  onViewChange
}) => {
  const navigationItems = [
    {
      id: 'chat',
      label: 'Chat',
      icon: <MessageCircle size={20} />,
      description: 'Talk about symptoms'
    },
    {
      id: 'dashboard',
      label: 'Insights',
      icon: <BarChart3 size={20} />,
      description: 'View patterns'
    },
    {
      id: 'calendar',
      label: 'Timeline',
      icon: <Calendar size={20} />,
      description: 'Track history'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <User size={20} />,
      description: 'Your health data'
    }
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-health-surface z-50 md:hidden">
        <div className="grid grid-cols-4 gap-1 p-2">
          {navigationItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className={cn(
                'flex flex-col items-center space-y-1 h-auto py-2 px-1',
                activeView === item.id 
                  ? 'text-health-primary bg-health-primary/10' 
                  : 'text-muted-foreground hover:text-health-primary'
              )}
              onClick={() => onViewChange(item.id)}
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Desktop Sidebar Navigation */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 md:bg-health-surface/30 md:backdrop-blur-sm md:border-r md:border-health-surface">
        <div className="flex flex-col p-6">
          {/* Logo */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-health-primary flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold">HealthLog</h1>
              <p className="text-xs text-muted-foreground">GPT Companion</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className={cn(
                  'w-full justify-start space-x-3 h-12 px-4',
                  activeView === item.id 
                    ? 'bg-health-primary text-health-primary-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-health-primary hover:bg-health-primary/5'
                )}
                onClick={() => onViewChange(item.id)}
              >
                {item.icon}
                <div className="text-left">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-70">{item.description}</div>
                </div>
              </Button>
            ))}
          </nav>

          {/* Settings */}
          <div className="mt-auto pt-6">
            <Button
              variant="ghost"
              className="w-full justify-start space-x-3 h-12 px-4 text-muted-foreground hover:text-health-primary hover:bg-health-primary/5"
            >
              <Settings size={20} />
              <span>Settings</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
