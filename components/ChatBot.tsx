import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { SmileyFaceIcon, CloseIcon, PaperAirplaneIcon } from './Icons';

interface Message {
    role: 'user' | 'model';
    text: string;
}

export const ChatBot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', text: 'Hello! I am the KDC Render AI assistant. How can I help you with your architectural rendering questions today?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const isInitialized = useRef(false);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const initializeChat = () => {
        if (isInitialized.current || !process.env.API_KEY) {
            if (!process.env.API_KEY) console.error("API_KEY is not set. Chatbot will not function.");
            return;
        }
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: "You are a friendly and helpful AI assistant for KDC Render, a photorealistic architectural rendering application. Your goal is to answer user questions about the platform's features, architectural styles, rendering techniques, and pricing. Keep your answers concise and helpful.",
                },
            });
            isInitialized.current = true;
        } catch (error) {
            console.error("Failed to initialize chatbot:", error);
            setMessages(prev => [...prev, { role: 'model', text: 'Could not connect to the AI assistant at this time.' }]);
        }
    };
    
    const handleToggleOpen = () => {
        setIsOpen(prev => {
            const willBeOpen = !prev;
            if (willBeOpen && !isInitialized.current) {
                initializeChat();
            }
            return willBeOpen;
        });
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedInput = inputValue.trim();
        if (!trimmedInput || isLoading || !chatRef.current) return;

        const newUserMessage: Message = { role: 'user', text: trimmedInput };
        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await chatRef.current.sendMessage({ message: trimmedInput });
            const modelResponse: Message = { role: 'model', text: response.text };
            setMessages(prev => [...prev, modelResponse]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage: Message = { role: 'model', text: 'Sorry, I encountered an error. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Chat Window */}
            <div className={`fixed bottom-24 right-4 sm:right-8 w-[calc(100%-2rem)] max-w-sm h-[70vh] max-h-[600px] bg-gray-900 border border-white/10 rounded-xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out z-50 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10 flex-shrink-0">
                    <h3 className="font-bold text-lg">AI Assistant</h3>
                    <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-grow p-4 overflow-y-auto space-y-4 scrollbar-hide">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-xs md:max-w-sm rounded-lg px-4 py-2 ${msg.role === 'user' ? 'bg-gold text-black' : 'bg-gray-800 text-white/90'}`}>
                                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                         <div className="flex justify-start">
                            <div className="max-w-xs md:max-w-sm rounded-lg px-4 py-2 bg-gray-800 text-white/90">
                                <div className="flex items-center space-x-2">
                                    <span className="h-2 w-2 bg-white/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="h-2 w-2 bg-white/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="h-2 w-2 bg-white/50 rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/10 flex-shrink-0">
                    <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask a question..."
                            className="w-full bg-black/30 border border-white/20 rounded-full py-2 px-4 focus:ring-2 focus:ring-gold focus:outline-none text-sm"
                            disabled={isLoading || !isInitialized.current}
                        />
                        <button type="submit" disabled={isLoading || !inputValue.trim() || !isInitialized.current} className="bg-gold text-black rounded-full p-2.5 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-yellow-300">
                            <PaperAirplaneIcon className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </div>

            {/* Chat Bubble */}
            <button
                onClick={handleToggleOpen}
                className="fixed bottom-4 right-4 sm:right-8 bg-gold text-black rounded-full p-4 shadow-lg hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-4 focus:ring-offset-black focus:ring-gold transition-transform hover:scale-110 z-50"
                aria-label="Open AI Assistant"
            >
                <SmileyFaceIcon className="w-7 h-7" />
            </button>
        </>
    );
};
