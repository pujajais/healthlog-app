
import React, { useState, useRef, useEffect } from 'react';
import { VoiceOrb } from './VoiceOrb';
import { MessageBubble } from './MessageBubble';
import { QuickActions } from './QuickActions';
import { SymptomTags } from './SymptomTags';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  tags?: string[];
  severity?: number;
}

export const ConversationFlow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Good morning! How are you feeling today?",
      timestamp: new Date(),
    }
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleRecordingComplete = (transcript: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: transcript,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response with health analysis
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: "I understand you're experiencing a headache in your left temple with a severity of 7/10. Have you taken any medication yet, or noticed any triggers like stress or lack of sleep?",
        timestamp: new Date(),
        tags: ['headache', 'left temple', 'severe', 'pain'],
        severity: 7
      };

      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleQuickAction = (action: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: action,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // AI response based on quick action
    setTimeout(() => {
      let aiContent = "Thanks for the update. ";
      if (action.includes('better')) {
        aiContent += "That's great to hear! What do you think helped?";
      } else if (action.includes('same')) {
        aiContent += "I see. Let's track any changes throughout the day.";
      } else if (action.includes('worse')) {
        aiContent += "I'm sorry you're feeling worse. Can you describe what's changed?";
      }

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiContent,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiResponse]);
    }, 800);
  };

  return (
    <div className="flex flex-col h-full max-h-screen">
      {/* Conversation Area */}
      <ScrollArea ref={scrollAreaRef} className="flex-1 px-4 py-6 custom-scrollbar">
        <div className="space-y-4 max-w-2xl mx-auto">
          {messages.map((message) => (
            <div key={message.id} className="animate-fade-in">
              <MessageBubble message={message} />
              {message.tags && (
                <div className="mt-2">
                  <SymptomTags tags={message.tags} severity={message.severity} />
                </div>
              )}
            </div>
          ))}
          
          {isRecording && (
            <div className="animate-fade-in">
              <div className="flex justify-center">
                <div className="glass-card px-4 py-2 text-sm text-health-primary animate-pulse">
                  Listening to your voice...
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Quick Actions */}
      <div className="px-4 pb-4">
        <QuickActions onActionSelect={handleQuickAction} />
      </div>

      {/* Voice Input Area */}
      <div className="p-6 bg-health-surface/50 backdrop-blur-sm border-t border-health-surface">
        <div className="flex flex-col items-center space-y-4 max-w-2xl mx-auto">
          <VoiceOrb
            onRecordingStart={() => setIsRecording(true)}
            onRecordingStop={() => setIsRecording(false)}
            onRecordingComplete={handleRecordingComplete}
          />
          
          <p className="text-sm text-muted-foreground text-center max-w-sm">
            Tap the orb and speak naturally about how you're feeling
          </p>
        </div>
      </div>
    </div>
  );
};
