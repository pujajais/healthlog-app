
/**
 * Simple browser Speech Recognition hook using the Web Speech API.
 * Works in modern Chromium-based browsers. Falls back gracefully when unsupported.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

type UseSpeechRecognitionOptions = {
  lang?: string;
  interim?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onFinal?: (finalText: string) => void;
  onError?: (message: string) => void;
};

type RecognitionInstance = any;

export function useSpeechRecognition(options: UseSpeechRecognitionOptions = {}) {
  const { lang = 'en-US', interim = true, onStart, onEnd, onFinal, onError } = options;

  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  const recogRef = useRef<RecognitionInstance | null>(null);
  const finalBufferRef = useRef<string>('');

  useEffect(() => {
    const hasSR = typeof window !== 'undefined' &&
      ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
    setIsSupported(!!hasSR);
  }, []);

  const start = useCallback(() => {
    if (!isSupported) return;

    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recog: RecognitionInstance = new SR();

    finalBufferRef.current = '';
    setTranscript('');
    setError(null);

    recog.lang = lang;
    recog.interimResults = interim;
    recog.continuous = false; // one utterance

    recog.onstart = () => {
      setIsListening(true);
      onStart?.();
    };

    recog.onresult = (event: any) => {
      let interimText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const text = res[0]?.transcript ?? '';
        if (res.isFinal) {
          finalBufferRef.current += text + ' ';
        } else {
          interimText += text + ' ';
        }
      }
      // Show interim or the current final buffer while listening
      const display = interim ? interimText || finalBufferRef.current : finalBufferRef.current;
      setTranscript(display.trim());
    };

    recog.onerror = (e: any) => {
      const msg = e?.error || 'Speech recognition error';
      setError(msg);
      onError?.(msg);
    };

    recog.onend = () => {
      setIsListening(false);
      const finalText = finalBufferRef.current.trim();
      if (finalText) onFinal?.(finalText);
      onEnd?.();
    };

    recogRef.current = recog;
    recog.start();
  }, [isSupported, lang, interim, onStart, onEnd, onFinal, onError]);

  const stop = useCallback(() => {
    recogRef.current?.stop();
  }, []);

  const reset = useCallback(() => {
    finalBufferRef.current = '';
    setTranscript('');
    setError(null);
  }, []);

  return {
    isSupported,
    isListening,
    transcript,
    error,
    start,
    stop,
    reset,
  };
}

