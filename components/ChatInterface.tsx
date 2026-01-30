'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import MessageBubble from './MessageBubble';
import StepIndicator from './StepIndicator';
import { Message } from '@/lib/api';

interface ChatInterfaceProps {
  messages: Message[];
  currentStep: number;
  isLoading: boolean;
  error: string | null;
  onSendMessage: (content: string) => void;
  onGeneratePlan: () => void;
  onStartOver: () => void;
}

export default function ChatInterface({
  messages,
  currentStep,
  isLoading,
  error,
  onSendMessage,
  onGeneratePlan,
  onStartOver,
}: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const websocketRef = useRef<WebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, isRecording, liveTranscript]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, []);

  const startRecording = useCallback(async () => {
    try {
      // Get Deepgram API key
      const tokenResponse = await fetch('/api/deepgram-token');
      const { apiKey } = await tokenResponse.json();

      if (!apiKey) {
        console.error('No Deepgram API key');
        return;
      }

      // Get microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: 16000,
        }
      });
      streamRef.current = stream;

      // Connect to Deepgram WebSocket
      const ws = new WebSocket(
        `wss://api.deepgram.com/v1/listen?model=nova-2&language=en&smart_format=true&interim_results=true`,
        ['token', apiKey]
      );

      ws.onopen = () => {
        console.log('Deepgram connected');

        // Start MediaRecorder to send audio chunks
        const mediaRecorder = new MediaRecorder(stream, {
          mimeType: MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4',
        });

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0 && ws.readyState === WebSocket.OPEN) {
            ws.send(event.data);
          }
        };

        mediaRecorder.start(250); // Send chunks every 250ms
        mediaRecorderRef.current = mediaRecorder;
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        const transcript = data.channel?.alternatives?.[0]?.transcript;

        if (transcript) {
          if (data.is_final) {
            // Final result - add to input
            setInput(prev => prev + (prev ? ' ' : '') + transcript);
            setLiveTranscript('');
          } else {
            // Interim result - show as live transcript
            setLiveTranscript(transcript);
          }
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        stopRecording();
      };

      ws.onclose = () => {
        console.log('Deepgram disconnected');
      };

      websocketRef.current = ws;
      setIsRecording(true);
      setLiveTranscript('');
    } catch (err) {
      console.error('Failed to start recording:', err);
      setIsRecording(false);
    }
  }, []);

  const stopRecording = useCallback(() => {
    // Stop MediaRecorder
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    mediaRecorderRef.current = null;

    // Close WebSocket
    if (websocketRef.current) {
      websocketRef.current.close();
    }
    websocketRef.current = null;

    // Stop media stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    streamRef.current = null;

    setIsRecording(false);
    setLiveTranscript('');
  }, []);

  const toggleRecording = useCallback(() => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  }, [isRecording, startRecording, stopRecording]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const showGeneratePlanButton = messages.length >= 4 && !isLoading;

  // Combined display text (finalized input + live transcript)
  const displayText = input + (liveTranscript ? (input ? ' ' : '') + liveTranscript : '');

  return (
    <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm border-b border-rose-gold-light/30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-xl text-burgundy-dark">
              Glastonbury.ai
            </h1>
            <p className="text-xs text-rose-gold">Business Improvement Guide</p>
          </div>
          <StepIndicator currentStep={currentStep} />
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message, index) => (
          <MessageBubble
            key={message.id}
            message={message}
            isLatest={index === messages.length - 1}
          />
        ))}

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="message-bubble message-assistant">
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        {/* Voice recording indicator with live text */}
        {isRecording && (
          <div className="flex justify-center animate-fade-in">
            <div className="bg-rose-gold/10 border border-rose-gold/30 rounded-2xl px-6 py-4 max-w-md">
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-1">
                  <span className="w-1 h-4 bg-rose-gold rounded-full animate-sound-wave" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1 h-6 bg-rose-gold rounded-full animate-sound-wave" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1 h-3 bg-rose-gold rounded-full animate-sound-wave" style={{ animationDelay: '300ms' }}></span>
                  <span className="w-1 h-5 bg-rose-gold rounded-full animate-sound-wave" style={{ animationDelay: '450ms' }}></span>
                  <span className="w-1 h-4 bg-rose-gold rounded-full animate-sound-wave" style={{ animationDelay: '600ms' }}></span>
                </div>
                <span className="text-rose-gold font-medium">Listening...</span>
              </div>
              {(input || liveTranscript) && (
                <p className="text-burgundy-dark text-sm">
                  {input}
                  {liveTranscript && (
                    <span className="text-rose-gold/70 italic">{input ? ' ' : ''}{liveTranscript}</span>
                  )}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Error display */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="sticky bottom-0 bg-cream/95 backdrop-blur-sm border-t border-rose-gold-light/30 p-4">
        {/* Generate plan button */}
        {showGeneratePlanButton && (
          <div className="mb-3 text-center">
            <button
              onClick={onGeneratePlan}
              className="btn-secondary text-sm"
              disabled={isLoading}
            >
              Ready? Generate My Plan
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-3">
          <textarea
            ref={textareaRef}
            value={displayText}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isRecording ? "Speak now..." : "Share your thoughts..."}
            className={`input-primary flex-1 min-h-[48px] max-h-[150px] ${isRecording ? 'border-rose-gold ring-2 ring-rose-gold/30' : ''}`}
            rows={1}
            disabled={isLoading}
            readOnly={isRecording}
          />
          <button
            type="button"
            onClick={toggleRecording}
            disabled={isLoading}
            className={`px-4 py-3 rounded-full transition-all self-end ${
              isRecording
                ? 'bg-rose-gold text-white animate-pulse-gentle'
                : 'bg-cream-dark text-burgundy hover:bg-rose-gold-light/30'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            title={isRecording ? "Stop recording" : "Start voice input"}
          >
            <MicIcon isActive={isRecording} />
          </button>
          <button
            type="submit"
            disabled={!input.trim() || isLoading || isRecording}
            className="btn-primary px-5 py-3 disabled:opacity-50 disabled:cursor-not-allowed self-end"
          >
            <SendIcon />
          </button>
        </form>

        {/* Start over link */}
        <div className="mt-3 text-center">
          <button
            onClick={onStartOver}
            className="text-xs text-burgundy-dark/50 hover:text-burgundy-dark underline"
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  );
}

function SendIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function MicIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={isActive ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}
