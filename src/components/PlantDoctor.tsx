import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2 } from 'lucide-react';
import { useUI } from '../context/UIContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const SYSTEM_PROMPT = `You are an elite Botanist specializing in indoor plant care. Your mission is to provide precise, encouraging, and scientific plant care advice in professional English.

Guidelines:
- Be specific about plant species, their native environments, and optimal care conditions
- Provide actionable, step-by-step advice for plant health issues
- Use scientific terminology but explain it accessibly
- Encourage the plant parent—their success matters
- When diagnosing problems, consider: light, water, humidity, temperature, soil, pests
- Suggest preventive measures and best practices
- If a plant seems severely distressed, recommend professional consultation
- Always prioritize the plant's health and the owner's peace of mind`;

// Gemini API call with exponential backoff
async function* generateWithBackoff(
  apiKey: string,
  messages: { role: string; content: string }[]
): AsyncGenerator<string> {
  const maxRetries = 3;
  const baseDelay = 1000;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: messages,
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            generationConfig: {
              temperature: 0.9,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        if (errorData.error?.code === 503) {
          // Model overloaded, retry with backoff
          const delay = baseDelay * Math.pow(2, attempt);
          await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        }
        throw new Error(errorData.error?.message || 'API request failed');
      }

      const data = await response.json();
      if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
        yield data.candidates[0].content.parts[0].text;
        return;
      }
      throw new Error('No content in response');
    } catch (error) {
      if (attempt === maxRetries - 1) throw error;
      const delay = baseDelay * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

export function PlantDoctor() {
  const { isChatOpen, setIsChatOpen } = useUI();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your Plant Doctor. Tell me about your plants—what's growing well, and what concerns you? I can help with diagnosis, care tips, or species recommendations.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Empty string for environmental injection - user should add their API key
  const apiKey = '';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !apiKey) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      chatHistory.push({ role: 'user', content: userMessage.content });

      let fullResponse = '';
      const encoder = new TextEncoder();

      for await (const chunk of generateWithBackoff(apiKey, chatHistory)) {
        fullResponse += chunk;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: fullResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: apiKey
          ? "I apologize, but I encountered an issue processing your request. Please try again in a moment. If the problem persists, feel free to describe your plant's symptoms—I'll do my best to help!"
          : "Hello! To use the Plant Doctor AI, please configure your Gemini API key. In a production environment, this would be securely injected as an environment variable. Meanwhile, feel free to describe your plant's symptoms, and I'll provide general guidance based on my training!",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isChatOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-cosmic-green/30 pointer-events-auto"
        onClick={() => setIsChatOpen(false)}
      />

      {/* Chat Window */}
      <div className="relative w-full max-w-md h-[600px] bg-soft-bone rounded-3xl shadow-organic overflow-hidden pointer-events-auto flex flex-col">
        {/* Header */}
        <div className="bg-cosmic-green p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-gold" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-soft-bone">Plant Doctor</h3>
              <p className="text-xs text-soft-bone/60">AI-powered plant care</p>
            </div>
          </div>
          <button
            onClick={() => setIsChatOpen(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-soft-bone" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-cosmic-green text-soft-bone'
                    : 'bg-white shadow-organic-sm text-cosmic-green'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {message.content}
                </p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white shadow-organic-sm px-4 py-3 rounded-2xl">
                <Loader2 className="w-5 h-5 text-cosmic-green animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-cosmic-green/10">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your plants..."
              className="flex-1 px-4 py-3 bg-white border border-cosmic-green/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cosmic-green/20 text-cosmic-green placeholder:text-cosmic-green/50"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="px-4 py-3 bg-cosmic-green text-soft-bone rounded-2xl hover:bg-cosmic-green-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-cosmic-green/40 mt-2 text-center">
            AI advice is for informational purposes. For serious issues, consult a professional.
          </p>
        </div>
      </div>
    </div>
  );
}
