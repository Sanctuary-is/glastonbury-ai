'use client';

import { useState, useCallback } from 'react';
import WelcomeScreen from '@/components/WelcomeScreen';
import ChatInterface from '@/components/ChatInterface';
import PlanOutput from '@/components/PlanOutput';
import EmailCapture from '@/components/EmailCapture';
import { Message, sendMessage, generateId } from '@/lib/api';
import { createInitialGreeting } from '@/lib/prompts';

type ViewState = 'welcome' | 'chat' | 'plan';

export default function PlanPage() {
  const [view, setView] = useState<ViewState>('welcome');
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleBeginJourney = useCallback(() => {
    // Add initial greeting from assistant
    const initialMessage: Message = {
      id: generateId(),
      role: 'assistant',
      content: createInitialGreeting(),
      timestamp: new Date(),
    };
    setMessages([initialMessage]);
    setView('chat');
  }, []);

  const handleSendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    setError(null);
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await sendMessage(updatedMessages);

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
      setCurrentStep(response.currentStep);

      // Check if plan is ready (indicated by response)
      if (response.isReady) {
        setGeneratedPlan(response.message);
        setView('plan');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  const handleGeneratePlan = useCallback(async () => {
    if (isLoading) return;

    setIsLoading(true);
    setError(null);

    const planRequestMessage: Message = {
      id: generateId(),
      role: 'user',
      content: "I'm ready to receive my improvement plan now. Please generate a comprehensive plan based on everything we've discussed.",
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, planRequestMessage];

    try {
      const response = await sendMessage(updatedMessages);
      setGeneratedPlan(response.message);
      setView('plan');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate plan. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  const handleStartOver = useCallback(() => {
    setMessages([]);
    setCurrentStep(1);
    setGeneratedPlan(null);
    setError(null);
    setView('welcome');
  }, []);

  const handleBackToChat = useCallback(() => {
    setGeneratedPlan(null);
    setView('chat');
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {view === 'welcome' && (
        <WelcomeScreen onBegin={handleBeginJourney} />
      )}

      {view === 'chat' && (
        <ChatInterface
          messages={messages}
          currentStep={currentStep}
          isLoading={isLoading}
          error={error}
          onSendMessage={handleSendMessage}
          onGeneratePlan={handleGeneratePlan}
          onStartOver={handleStartOver}
        />
      )}

      {view === 'plan' && generatedPlan && (
        <div className="flex-1 flex flex-col">
          <PlanOutput
            plan={generatedPlan}
            onStartOver={handleStartOver}
            onBackToChat={handleBackToChat}
          />
          <EmailCapture />
        </div>
      )}
    </div>
  );
}
