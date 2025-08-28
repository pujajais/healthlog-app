import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { 
  Mic, 
  MicOff, 
  Camera, 
  Send, 
  Volume2, 
  RotateCcw 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { BodyModel } from '@/components/BodyModel';
import { cn } from '@/lib/utils';

interface Attachment {
  type: 'image' | 'file';
  name: string;
  url?: string; // data/object URL for previews
  size?: number;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  method?: 'text' | 'voice' | 'photo' | 'quick_action';
  timestamp: Date;
  tags?: string[];
  severity?: number;
  body_part?: string;
  options?: string[];
  attachments?: Attachment[]; // legacy for demo attachments
  mediaUrl?: string; // base64 for photo/voice
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Good morning! How are you feeling today? I'm here to help you track your symptoms and wellness.",
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcriptText, setTranscriptText] = useState('');
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  
  const { user } = useAuth();
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);
const mediaRecorderRef = useRef<MediaRecorder | null>(null);
const audioChunksRef = useRef<Blob[]>([]);
const imageInputRef = useRef<HTMLInputElement | null>(null);
const recordSeconds = useRef<number>(0);
const [recordingSeconds, setRecordingSeconds] = useState(0);
const timerIntervalRef = useRef<number | null>(null);
const stopTimeoutRef = useRef<number | null>(null);

// Body model selection
const [selectedPart, setSelectedPart] = useState<{ id: string; label: string } | null>(null);
const [sensation, setSensation] = useState<string | null>(null);
const [intensity, setIntensity] = useState<number | null>(null);

// Removed SpeechRecognition hook for this build; using MediaRecorder API only


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    createChatSession();
  }, []);

  const createChatSession = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('chat_sessions')
        .insert([{ user_id: user.id, session_type: 'check_in' }])
        .select()
        .single();
      
      if (error) throw error;
      setCurrentSessionId(data.session_id);
    } catch (error) {
      console.error('Error creating chat session:', error);
    }
  };

  const saveMessage = async (message: Omit<Message, 'id' | 'timestamp'>) => {
    if (!user || !currentSessionId) return;
    
    try {
      const { data, error } = await supabase
        .from('messages')
        .insert([{
          session_id: currentSessionId,
          user_id: user.id,
          role: message.role,
          content: message.content,
          input_method: message.method || 'text'
        }])
        .select()
        .single();
      
      if (error) throw error;
      return data.message_id;
    } catch (error) {
      console.error('Error saving message:', error);
    }
  };

const startRecording = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;
    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (event) => {
      if (event.data?.size > 0) audioChunksRef.current.push(event.data);
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Audio = reader.result as string; // data:... base64
        addMessage('user', 'Voice message recorded', 'voice', base64Audio);
      };
      reader.readAsDataURL(audioBlob);
      stream.getTracks().forEach((track) => track.stop());
      setIsProcessing(false);
    };

    mediaRecorder.start();
    setIsRecording(true);
    setIsProcessing(false);
    recordSeconds.current = 0;
    setRecordingSeconds(0);
    // Timer every 1s
    timerIntervalRef.current = window.setInterval(() => {
      recordSeconds.current += 1;
      setRecordingSeconds(recordSeconds.current);
    }, 1000);
    // Auto stop after 60s
    stopTimeoutRef.current = window.setTimeout(() => {
      if (mediaRecorderRef.current?.state === 'recording') {
        stopRecording();
      }
    }, 60000);
  } catch (error) {
    console.error('Error starting recording:', error);
    alert('Microphone access denied. Please allow microphone access.');
  }
};

const stopRecording = () => {
  if (timerIntervalRef.current) {
    window.clearInterval(timerIntervalRef.current);
    timerIntervalRef.current = null;
  }
  if (stopTimeoutRef.current) {
    window.clearTimeout(stopTimeoutRef.current);
    stopTimeoutRef.current = null;
  }
  if (mediaRecorderRef.current?.state === 'recording') {
    setIsRecording(false);
    setIsProcessing(true);
    mediaRecorderRef.current.stop();
  } else {
    setIsRecording(false);
  }
};

const addMessage = async (
  role: 'user' | 'assistant',
  content: string,
  method: 'text' | 'voice' | 'photo' | 'quick_action' = 'text',
  mediaUrl: string | null = null
) => {
  const newMessage: Message = {
    id: Date.now().toString(),
    role,
    content,
    method,
    timestamp: new Date(),
    mediaUrl: mediaUrl || undefined,
  };
  setMessages((prev) => [...prev, newMessage]);

  // Save to Supabase only for text messages and when logged in
  if (method === 'text' && user && currentSessionId) {
    try {
      await supabase.from('messages').insert({
        session_id: currentSessionId,
        user_id: user.id,
        role,
        content,
        input_method: method,
      });
    } catch (e) {
      console.error('Failed saving message', e);
    }
  }
};

const handleSendMessage = async (
  content: string,
  method: 'text' | 'voice' | 'quick_action' = 'text'
) => {
  if (!content.trim()) return;
  await addMessage('user', content, method);

  // Simple simulated AI response
  const reply =
    method === 'text'
      ? 'I understand you mentioned: ' + content + '. Can you tell me more about when this started?'
      : 'Noted.';
  setTimeout(() => {
    addMessage('assistant', reply, 'text');
  }, 1000);
};

  const generateAIResponse = (userInput: string) => {
    const input = userInput.toLowerCase();
    
    if (input.includes('headache') || input.includes('head')) {
      return {
        content: "I understand you're experiencing a headache. Can you tell me more about the location and type of pain?",
        options: ['Forehead', 'Temples', 'Back of head', 'Behind eyes', 'Whole head']
      };
    }
    
    if (input.includes('pain') || input.includes('hurt')) {
      return {
        content: "I'm sorry you're experiencing pain. Let's gather some details to help track this symptom. Where exactly is the pain located?",
        options: ['Sharp pain', 'Dull ache', 'Throbbing', 'Burning', 'Stabbing']
      };
    }
    
    if (input.includes('nausea') || input.includes('sick')) {
      return {
        content: "Nausea can be concerning. When did this start, and have you noticed any triggers like certain foods or activities?",
        options: ['After eating', 'Morning sickness', 'All day', 'During stress', 'With movement']
      };
    }
    
    return {
      content: "Thank you for sharing that with me. Can you provide more details about how you're feeling? Any specific symptoms I should know about?",
      options: ['Rate severity 1-10', 'Add more details', 'Mark as resolved', 'Set reminder']
    };
  };

  const extractSymptomData = async (content: string, messageId: string) => {
    if (!user) return;
    
    // Simple keyword extraction (in a real app, use NLP)
    const symptoms = [];
    const input = content.toLowerCase();
    
    let symptom_type = null;
    let severity = null;
    let body_region = null;
    
    if (input.includes('headache') || input.includes('head')) {
      symptom_type = 'headache';
      body_region = 'head';
    } else if (input.includes('back')) {
      symptom_type = 'back pain';
      body_region = 'back';
    } else if (input.includes('nausea') || input.includes('sick')) {
      symptom_type = 'nausea';
      body_region = 'abdomen';
    }
    
    // Extract severity
    const severityMatch = input.match(/(\d+)(?:\s*(?:out of|\/)\s*10)?/);
    if (severityMatch) {
      severity = Math.min(parseInt(severityMatch[1]), 5); // Convert to 1-5 scale
    }
    
    if (symptom_type) {
      try {
        const { error } = await supabase
          .from('symptom_entries')
          .insert([{
            user_id: user.id,
            session_id: currentSessionId,
            message_id: messageId,
            user_description: content,
            symptom_type,
            severity,
            ai_tags: [symptom_type, body_region].filter(Boolean)
          }]);
        
        if (error) throw error;
      } catch (error) {
        console.error('Error saving symptom data:', error);
      }
    }
  };

  const handleOptionClick = (option: string) => {
    handleSendMessage(option, 'quick_action');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputText);
    }
  };

// PHOTO: read as base64 and add message
const handleImageButtonClick = () => imageInputRef.current?.click();
const handleImageSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onloadend = () => {
    const base64 = reader.result as string;
    addMessage('user', 'Photo uploaded', 'photo', base64);
    toast({ title: 'Image attached', description: 'Stored locally for this session.' });
  };
  reader.readAsDataURL(file);
  e.target.value = '';
};

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Health Chat</h1>
            <p className="text-sm text-muted-foreground">
              Tell me about your symptoms or how you're feeling
            </p>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => (isRecording ? stopRecording() : startRecording())}
              aria-pressed={isRecording}
            >
              <Volume2 className="h-4 w-4 mr-2" />
              {isRecording ? 'Stop voice' : 'Voice'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleImageButtonClick}
            >
              <Camera className="h-4 w-4 mr-2" />
              Photo
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="h-4 w-4 mr-2" />
              Same as yesterday
            </Button>
          </div>
        </div>
      </div>

{/* Body selection and sensations */}
<div className="p-4 border-b bg-white">
  <div className="grid md:grid-cols-2 gap-4 items-start">
    <div>
      <h2 className="text-sm font-medium mb-2">Select body location</h2>
      <BodyModel onSelectLocation={(part: { id: string; label: string }) => {
        setSelectedPart(part);
        setSensation(null);
        setIntensity(null);
      }} />
    </div>
    <div>
      <h2 className="text-sm font-medium mb-2">Details</h2>
      {!selectedPart && (
        <p className="text-sm text-muted-foreground">Tap a body area to continue</p>
      )}
      {selectedPart && (
        <div className="space-y-4">
          <div>
            <h3 className="text-sm mb-2">What sensation?</h3>
            <div className="flex flex-wrap gap-2">
              {['pain','tingling','burning','itching','throbbing'].map((type) => (
                <Button key={type} size="sm" variant={sensation===type? 'default':'outline'} onClick={() => setSensation(type)} className="capitalize">
                  {type}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm mb-2">Intensity (1-5)</h3>
            <div className="flex gap-2">
              {[1,2,3,4,5].map((lvl) => (
                <Button key={lvl} size="sm" variant={intensity===lvl? 'default':'outline'} onClick={() => setIntensity(lvl)}>
                  {lvl}
                </Button>
              ))}
            </div>
          </div>
          {sensation && intensity && (
            <Button
              onClick={() => {
                addMessage('user', `Sensation: ${sensation} at ${selectedPart.label} — intensity ${intensity}/5`, 'text');
                setSelectedPart(null);
                setSensation(null);
                setIntensity(null);
              }}
            >
              Add to chat
            </Button>
          )}
        </div>
      )}
    </div>
  </div>
</div>

{/* Messages Area */}
<div className="flex-1 overflow-y-auto p-4 space-y-4">
  {messages.map((message) => (
    <div
      key={message.id}
      className={cn(
        "flex",
        message.role === 'user' ? 'justify-end' : 'justify-start'
      )}
    >
      <div
        className={cn(
          "max-w-[70%] rounded-lg p-3",
          message.role === 'user'
            ? 'bg-purple-600 text-white ml-12'
            : 'bg-gray-100 text-gray-900 mr-12'
        )}
      >
        <div className="flex items-start space-x-2">
          {message.role === 'assistant' && (
            <Avatar className="h-6 w-6 mt-1">
              <AvatarFallback className="text-xs bg-purple-100 text-purple-600">
                AI
              </AvatarFallback>
            </Avatar>
          )}
          <div className="flex-1">
            {/* Photo preview */}
            {message.method === 'photo' && message.mediaUrl ? (
              <img src={message.mediaUrl} alt="Uploaded" className={cn(
                "rounded-md border mb-2",
                message.role === 'user' ? 'border-white/20' : 'border-gray-200'
              )} style={{ maxHeight: 192, maxWidth: '100%', objectFit: 'cover' }} />
            ) : null}

            {/* Voice placeholder */}
            {message.method === 'voice' ? (
              <div className="flex items-center gap-2 mb-1">
                <Mic className="h-4 w-4" />
                <span className="text-sm">Voice message</span>
              </div>
            ) : null}

            {/* Text content */}
            {message.content && (
              <p className="text-sm leading-relaxed">{message.content}</p>
            )}

            <p className="text-xs opacity-70 mt-1">
              {message.timestamp.toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  ))}

  {/* Recording indicator */}
  {(isRecording || isProcessing) && (
    <div className="flex justify-end">
      <div className="bg-purple-100 text-purple-800 rounded-lg p-3 max-w-[70%] ml-12 flex items-center gap-2">
        <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></div>
        <span className="text-sm">
          {isRecording ? `Recording ${Math.floor(recordingSeconds/60)}:${String(recordingSeconds%60).padStart(2,'0')}` : 'Processing audio...'}
        </span>
      </div>
    </div>
  )}
  
  <div ref={messagesEndRef} />
</div>

      {/* Input Area */}
      <div className="bg-white border-t p-4">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your symptoms or tap mic to speak..."
              className="pr-24"
            />
<div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
  <Button
    variant="ghost"
    size="sm"
    className="p-1 h-8 w-8"
    onClick={handleImageButtonClick}
    aria-label="Attach image"
  >
    <Camera className="h-4 w-4" />
  </Button>
</div>

            {/* Hidden inputs for attachments */}
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleImageSelected}
            />
          </div>
          
          <Button
            onClick={isRecording ? stopRecording : startRecording}
            className={cn(
              "h-12 w-12 rounded-full p-0",
              isRecording 
                ? "bg-red-600 hover:bg-red-700" 
                : "bg-purple-600 hover:bg-purple-700"
            )}
            disabled={isProcessing}
            aria-label={isRecording ? "Stop recording" : "Start recording"}
          >
            {isRecording ? (
              <MicOff className="h-6 w-6" />
            ) : (
              <Mic className="h-6 w-6" />
            )}
          </Button>
          
<Button
  onClick={() => {
    const text = inputText.trim();
    if (!text) return;
    handleSendMessage(text);
    setInputText('');
  }}
  disabled={!inputText.trim()}
  className="h-12 w-12 rounded-full p-0"
  aria-label="Send message"
>
  <Send className="h-5 w-5" />
</Button>
        </div>
      </div>
    </div>
  );
}
