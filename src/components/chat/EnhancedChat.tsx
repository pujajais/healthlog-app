
import React, { useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useLocalSpeechRecognition } from '@/hooks/useLocalSpeechRecognition'
import { Mic, Square, Image as ImageIcon, Send } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

type Msg = {
  id: string
  role: 'user' | 'ai'
  text?: string
  imageUrl?: string
}

export default function EnhancedChat() {
  const { toast } = useToast()
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: "Hi! I'm your HealthLog assistant. Tap the mic to speak or attach a photo. This is a local demo—no data is uploaded.",
    },
  ])
  const [input, setInput] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  // Speech recognition
  const { supported, listening, transcript, start, stop, reset, error } =
    useLocalSpeechRecognition()

  // Handle mic click
  const onMicClick = () => {
    if (!supported) {
      toast({
        title: 'Speech not supported',
        description: 'Your browser does not support speech recognition.',
        variant: 'destructive',
      })
      return
    }
    if (listening) {
      stop()
    } else {
      reset()
      start()
    }
  }

  // When listening stops and we have a transcript, send it as a message
  React.useEffect(() => {
    if (!listening && transcript) {
      const text = transcript
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: 'user', text },
      ])
      // Simulate AI reply
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: 'ai',
            text:
              "Thanks, I heard: “" +
              text +
              "”. In the full app, this would be analyzed for symptoms.",
          },
        ])
      }, 600)
      reset()
    }
  }, [listening, transcript, reset])

  // Surface speech errors
  React.useEffect(() => {
    if (error) {
      toast({
        title: 'Mic error',
        description: String(error),
        variant: 'destructive',
      })
    }
  }, [error, toast])

  const openCamera = () => {
    fileRef.current?.click()
  }

  const onFileSelected: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', imageUrl: url, text: 'Photo' },
    ])
    // Simulate AI acknowledging image
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'ai',
          text:
            'Photo received (demo). In a full version this would be analyzed locally or uploaded with consent.',
        },
      ])
    }, 600)
    // Reset input so selecting the same file again works
    e.currentTarget.value = ''
  }

  const sendText = () => {
    const text = input.trim()
    if (!text) return
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', text },
    ])
    setInput('')
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'ai',
          text:
            "Noted. This is a demo response—your message was: “" +
            text +
            "”.",
        },
      ])
    }, 500)
  }

  const header = useMemo(
    () => (
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <div className="font-semibold">Chat</div>
        <div className="flex items-center gap-2">
          <Button
            variant={listening ? 'destructive' : 'secondary'}
            onClick={onMicClick}
            className="gap-2"
            title={supported ? (listening ? 'Stop' : 'Start voice') : 'Not supported'}
          >
            {listening ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {listening ? 'Stop' : 'Voice'}
          </Button>
          <Button variant="outline" onClick={openCamera} className="gap-2" title="Open camera">
            <ImageIcon className="h-4 w-4" />
            Photo
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={onFileSelected}
          />
        </div>
      </div>
    ),
    [onMicClick, openCamera, listening, supported]
  )

  return (
    <div className="flex flex-col h-full">
      {header}
      <div className="flex-1 overflow-auto p-4 space-y-3 bg-gray-50">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <Card
              className={`max-w-[80%] p-3 ${
                m.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-white'
              }`}
            >
              {m.imageUrl ? (
                <img
                  src={m.imageUrl}
                  alt="attachment"
                  className="rounded-md max-h-64 object-contain"
                />
              ) : (
                <p className="whitespace-pre-wrap text-sm">{m.text}</p>
              )}
            </Card>
          </div>
        ))}

        {/* Live transcript when listening */}
        {listening && (
          <div className="flex justify-end">
            <Card className="max-w-[80%] p-3 bg-primary/80 text-primary-foreground">
              <p className="text-sm opacity-90">
                {transcript || 'Listening… speak now'}
              </p>
            </Card>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="p-3 border-t bg-white">
        <div className="flex items-center gap-2">
          <input
            className="flex-1 h-11 rounded-md border bg-background px-3 text-sm outline-none"
            placeholder="Type a message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendText()
            }}
          />
          <Button onClick={sendText} className="gap-2">
            <Send className="h-4 w-4" />
            Send
          </Button>
        </div>
      </div>
    </div>
  )
}
