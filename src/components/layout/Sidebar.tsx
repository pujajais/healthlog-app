
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  MessageCircle, 
  BarChart3, 
  Clock, 
  FileText, 
  Upload, 
  Settings, 
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  isCollapsed?: boolean;
}

const navigationItems = [
  {
    icon: MessageCircle,
    label: 'Chat',
    page: 'chat',
    description: 'Talk to your AI health companion'
  },
  {
    icon: BarChart3,
    label: 'Insights',
    page: 'insights',
    description: 'Your patterns & predictions'
  },
  {
    icon: Clock,
    label: 'Timeline',
    page: 'timeline',
    description: 'Symptom history'
  },
  {
    icon: FileText,
    label: 'Care Plan',
    page: 'care-plan',
    description: 'Treatment & goals'
  },
  {
    icon: Upload,
    label: 'Reports',
    page: 'reports',
    description: 'Export for doctors'
  },
  {
    icon: Upload,
    label: 'Records',
    page: 'records',
    description: 'Medical files'
  }
];

const bottomItems = [
  {
    icon: Settings,
    label: 'Settings',
    page: 'settings'
  },
  {
    icon: HelpCircle,
    label: 'Help',
    page: 'help'
  }
];

export function Sidebar({ currentPage, onPageChange, isCollapsed = false }: SidebarProps) {
  const { user, signOut } = useAuth();

  return (
    <div className={cn(
      "h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        {!isCollapsed ? (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">
              H
            </div>
            <span className="font-semibold text-lg">HealthLog</span>
          </div>
        ) : (
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white text-sm font-bold mx-auto">
            H
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            
            return (
              <Button
                key={item.page}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-auto p-3",
                  isCollapsed && "px-3",
                  isActive && "bg-purple-600 text-white hover:bg-purple-700"
                )}
                onClick={() => onPageChange(item.page)}
              >
                <Icon className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
                {!isCollapsed && (
                  <div className="text-left">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs opacity-70 font-normal">
                      {item.description}
                    </div>
                  </div>
                )}
                {!isCollapsed && item.page === 'insights' && (
                  <Badge variant="secondary" className="ml-auto">
                    2
                  </Badge>
                )}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="p-2 border-t border-gray-200">
        <div className="space-y-1 mb-3">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;
            
            return (
              <Button
                key={item.page}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  isCollapsed && "px-3",
                  isActive && "bg-purple-600 text-white hover:bg-purple-700"
                )}
                onClick={() => onPageChange(item.page)}
              >
                <Icon className={cn("h-4 w-4", !isCollapsed && "mr-3")} />
                {!isCollapsed && item.label}
              </Button>
            );
          })}
        </div>

        {/* User Profile */}
        {user && (
          <div className={cn(
            "flex items-center space-x-3 p-2 rounded-lg bg-gray-50",
            isCollapsed && "justify-center"
          )}>
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.user_metadata?.avatar_url} />
              <AvatarFallback>
                {user.email?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {user.user_metadata?.full_name || user.email}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                  onClick={signOut}
                >
                  <LogOut className="h-3 w-3 mr-1" />
                  Sign out
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
