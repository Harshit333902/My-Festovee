'use client';

import { useChat } from '@ai-sdk/react';
import { Bot, User, Send, X, MessageSquare, Loader2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function AIAdvisorChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');

    const { messages, sendMessage, status, error } = useChat({
        api: '/api/chat',
        initialMessages: [
            {
                id: '1',
                role: 'assistant',
                parts: [{ type: 'text', text: 'Hello! I am Festovee AI, your Export Strategy & Compliance Advisor. To help me provide the most accurate guidance, could you tell me a bit about your current business? Are you just exploring exports for the first time, or are you an active exporter looking to scale into new markets?' }]
            },
        ],
        onError: (err) => {
            console.error("useChat Error:", err);
        }
    });

    const isLoading = status === 'submitted' || status === 'streaming';

    const handleInputChange = (e) => {
        setInput(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const currentInput = input;
        setInput('');

        try {
            await sendMessage({ text: currentInput });
        } catch (err) {
            console.error("Failed to send message:", err);
            setInput(currentInput); // Restore input on failure
        }
    };

    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, status]);

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <>
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 z-50 p-4 bg-slate-900 text-white rounded-full shadow-2xl hover:bg-slate-800 transition-colors duration-300 flex items-center justify-center transform hover:scale-105"
                    aria-label="Open AI Advisor"
                >
                    <MessageSquare className="w-6 h-6" />
                </button>
            )}

            {isOpen && (
                <div className="fixed bottom-6 right-6 z-50 w-[380px] h-[600px] max-h-[80vh] flex flex-col bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 bg-slate-900 text-white shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <Bot className="w-5 h-5 text-orange-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-sm">Festovee AI</h3>
                                <p className="text-xs text-slate-300">Export Strategy Advisor</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            aria-label="Close chat"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.map((m) => {
                            // Extract text from parts array if present, otherwise fallout to content
                            const content = m.parts ? m.parts.map(p => p.text).join('') : m.content;

                            return (
                                <div
                                    key={m.id}
                                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} w-full`}
                                >
                                    <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <div className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full ${m.role === 'user' ? 'bg-orange-100 text-orange-600' : 'bg-slate-200 text-slate-700'}`}>
                                            {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                        </div>
                                        <div className={`p-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed shadow-sm flex flex-col ${m.role === 'user' ? 'bg-orange-500 text-white rounded-tr-none' : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'}`}>
                                            {content}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        {isLoading && (
                            <div className="flex justify-start w-full">
                                <div className="flex gap-3 max-w-[85%] flex-row">
                                    <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 text-slate-700">
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    </div>
                                    <div className="p-3 rounded-2xl text-sm bg-white text-slate-500 border border-slate-200 rounded-tl-none flex items-center">
                                        Analyzing...
                                    </div>
                                </div>
                            </div>
                        )}
                        {error && (
                            <div className="text-red-500 text-xs text-center font-mono break-words">
                                ERROR: {error.message}
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-100 shrink-0">
                        <div className="relative flex items-center">
                            <input
                                className="w-full p-3 pr-12 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder:text-gray-400"
                                value={input}
                                placeholder="Ask about export compliance..."
                                onChange={handleInputChange}
                                disabled={isLoading}
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !input || !input.trim()}
                                className="absolute right-2 p-2 text-white bg-orange-500 rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-orange-600 transition-colors flex items-center justify-center"
                                aria-label="Send message"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="text-[10px] text-center text-gray-400 mt-2 font-medium">
                            Powered by Festovee AI
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}
