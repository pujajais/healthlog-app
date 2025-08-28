
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Brain, 
  Heart,
  AlertTriangle,
  Calendar,
  Target
} from 'lucide-react';

export const HealthDashboard: React.FC = () => {
  const todayStats = {
    overallScore: 75,
    symptomsLogged: 3,
    severity: 6,
    mood: 'moderate',
    insights: 2
  };

  const weeklyPatterns = [
    { day: 'Mon', score: 80, symptoms: 2 },
    { day: 'Tue', score: 65, symptoms: 4 },
    { day: 'Wed', score: 90, symptoms: 1 },
    { day: 'Thu', score: 70, symptoms: 3 },
    { day: 'Fri', score: 55, symptoms: 5 },
    { day: 'Sat', score: 85, symptoms: 2 },
    { day: 'Sun', score: 75, symptoms: 3 }
  ];

  const insights = [
    {
      type: 'pattern',
      title: 'Headache Pattern Detected',
      description: 'Your headaches typically occur on weekdays around 2 PM',
      icon: <Brain className="w-4 h-4" />,
      severity: 'medium'
    },
    {
      type: 'correlation',
      title: 'Sleep Impact',
      description: 'Pain levels increase after nights with less than 6 hours of sleep',
      icon: <Activity className="w-4 h-4" />,
      severity: 'high'
    }
  ];

  return (
    <div className="space-y-6 p-4 max-w-4xl mx-auto">
      {/* Today's Summary */}
      <Card className="health-card">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-display">Today's Summary</CardTitle>
            <Badge variant="secondary" className="bg-health-primary/10 text-health-primary">
              {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-health-success/10 mx-auto mb-2">
                <Target className="w-6 h-6 text-health-success" />
              </div>
              <div className="text-2xl font-display font-bold text-health-success">{todayStats.overallScore}</div>
              <div className="text-xs text-muted-foreground">Wellness Score</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-health-primary/10 mx-auto mb-2">
                <Activity className="w-6 h-6 text-health-primary" />
              </div>
              <div className="text-2xl font-display font-bold">{todayStats.symptomsLogged}</div>
              <div className="text-xs text-muted-foreground">Symptoms Logged</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-health-warning/10 mx-auto mb-2">
                <AlertTriangle className="w-6 h-6 text-health-warning" />
              </div>
              <div className="text-2xl font-display font-bold">{todayStats.severity}/10</div>
              <div className="text-xs text-muted-foreground">Avg Severity</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-health-accent/10 mx-auto mb-2">
                <Brain className="w-6 h-6 text-health-accent" />
              </div>
              <div className="text-2xl font-display font-bold">{todayStats.insights}</div>
              <div className="text-xs text-muted-foreground">New Insights</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Patterns */}
      <Card className="health-card">
        <CardHeader>
          <CardTitle className="text-lg font-display flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Weekly Patterns</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {weeklyPatterns.map((day, index) => (
              <div key={day.day} className="flex items-center space-x-4">
                <div className="w-8 text-sm font-medium text-muted-foreground">{day.day}</div>
                <div className="flex-1">
                  <Progress 
                    value={day.score} 
                    className="h-2"
                  />
                </div>
                <div className="w-12 text-sm font-medium">{day.score}%</div>
                <div className="flex items-center space-x-1">
                  {day.symptoms > 3 ? (
                    <TrendingUp className="w-4 h-4 text-health-warning" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-health-success" />
                  )}
                  <span className="text-xs text-muted-foreground">{day.symptoms}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card className="health-card">
        <CardHeader>
          <CardTitle className="text-lg font-display flex items-center space-x-2">
            <Brain className="w-5 h-5" />
            <span>AI Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 rounded-xl bg-health-surface/50">
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full
                  ${insight.severity === 'high' ? 'bg-health-error/10' : 
                    insight.severity === 'medium' ? 'bg-health-warning/10' : 
                    'bg-health-success/10'}
                `}>
                  {insight.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
                <Badge 
                  variant="secondary" 
                  className={`text-xs ${
                    insight.severity === 'high' ? 'bg-health-error/10 text-health-error' :
                    insight.severity === 'medium' ? 'bg-health-warning/10 text-health-warning' :
                    'bg-health-success/10 text-health-success'
                  }`}
                >
                  {insight.severity}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
