
import React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, TrendingUp, MapPin, Clock } from 'lucide-react';

interface SymptomTagsProps {
  tags: string[];
  severity?: number;
  className?: string;
}

export const SymptomTags: React.FC<SymptomTagsProps> = ({ 
  tags, 
  severity, 
  className 
}) => {
  const getTagIcon = (tag: string) => {
    if (tag.includes('temple') || tag.includes('head') || tag.includes('location')) {
      return <MapPin size={12} />;
    }
    if (tag.includes('severe') || tag.includes('pain')) {
      return <AlertCircle size={12} />;
    }
    if (tag.includes('morning') || tag.includes('time')) {
      return <Clock size={12} />;
    }
    return <TrendingUp size={12} />;
  };

  const getTagColor = (tag: string) => {
    if (tag.includes('severe') || severity && severity >= 7) {
      return 'bg-health-error/10 text-health-error border-health-error/20';
    }
    if (tag.includes('headache') || tag.includes('pain')) {
      return 'bg-health-warning/10 text-health-warning border-health-warning/20';
    }
    if (tag.includes('location') || tag.includes('temple')) {
      return 'bg-health-secondary/10 text-health-secondary border-health-secondary/20';
    }
    return 'bg-health-primary/10 text-health-primary border-health-primary/20';
  };

  return (
    <div className={cn('flex flex-wrap gap-2 ml-11', className)}>
      {/* Severity indicator */}
      {severity && (
        <div className={cn(
          'inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border',
          severity >= 8 ? 'bg-health-error/10 text-health-error border-health-error/20' :
          severity >= 6 ? 'bg-health-warning/10 text-health-warning border-health-warning/20' :
          severity >= 4 ? 'bg-health-accent/10 text-health-accent border-health-accent/20' :
          'bg-health-success/10 text-health-success border-health-success/20'
        )}>
          <AlertCircle size={12} />
          <span>{severity}/10 severity</span>
        </div>
      )}

      {/* Symptom tags */}
      {tags.map((tag, index) => (
        <div
          key={index}
          className={cn(
            'inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border',
            getTagColor(tag)
          )}
        >
          {getTagIcon(tag)}
          <span className="capitalize">{tag}</span>
        </div>
      ))}
    </div>
  );
};
