
import { useCallback, useEffect, useRef, useState } from 'react'

// Provide minimal local aliases so TS doesn't error when lib.dom types are missing
type SpeechRecognition = any
type SpeechRecognitionEvent = any

declare global {
  // Safari + generic support
  interface Window {
    webkitSpeechRecognition?: any
    SpeechRecognition?: any
  }
}

type Recognition = SpeechRecognition | any

export function useLocalSpeechRecognition() {
  const [supported, setSupported] = useState(false)
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<Recognition | null>(null)

  useEffect(() => {
    const SpeechRecognitionImpl =
      (window as any).SpeechRecognition || window.webkitSpeechRecognition
    setSupported(!!SpeechRecognitionImpl)

    if (SpeechRecognitionImpl) {
      const rec: Recognition = new SpeechRecognitionImpl()
      rec.continuous = false
      rec.interimResults = true
      rec.lang = 'en-US'

      rec.onresult = (event: SpeechRecognitionEvent) => {
        let finalText = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i]
          finalText += res[0].transcript
        }
        setTranscript(finalText.trim())
      }

      rec.onstart = () => setListening(true)
      rec.onend = () => setListening(false)
      rec.onerror = (e: any) => {
        setError(e?.error || 'speech-error')
        setListening(false)
      }

      recognitionRef.current = rec
    }

    return () => {
      recognitionRef.current?.abort?.()
      recognitionRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    setError(null)
    setTranscript('')
    recognitionRef.current?.start?.()
  }, [])

  const stop = useCallback(() => {
    recognitionRef.current?.stop?.()
  }, [])

  const reset = useCallback(() => {
    setTranscript('')
    setError(null)
  }, [])

  return { supported, listening, transcript, start, stop, reset, error }
}
