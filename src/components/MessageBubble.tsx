
import React from 'react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  tags?: string[];
  severity?: number;
}

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.type === 'user';
  
  return (
    <div className={cn(
      'flex items-start space-x-3',
      isUser ? 'flex-row-reverse space-x-reverse' : 'flex-row'
    )}>
      {/* Avatar */}
      <div className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
        isUser ? 'bg-health-primary' : 'bg-health-surface border border-health-primary/20'
      )}>
        {isUser ? (
          <User size={16} className="text-health-primary-foreground" />
        ) : (
          <Bot size={16} className="text-health-primary" />
        )}
      </div>

      {/* Message Content */}
      <div className={cn(
        'max-w-[75%] sm:max-w-[60%]',
        isUser ? 'items-end' : 'items-start'
      )}>
        <div className={cn(
          'rounded-2xl px-4 py-3 shadow-sm',
          isUser 
            ? 'message-user bg-health-primary text-health-primary-foreground rounded-br-md' 
            : 'message-ai glass-card rounded-bl-md'
        )}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </div>
        
        {/* Timestamp */}
        <div className={cn(
          'mt-1 px-2',
          isUser ? 'text-right' : 'text-left'
        )}>
          <span className="text-xs text-muted-foreground">
            {format(message.timestamp, 'HH:mm')}
          </span>
        </div>
      </div>
    </div>
  );
};
