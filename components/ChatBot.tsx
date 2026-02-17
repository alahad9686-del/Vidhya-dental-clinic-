
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { HOSPITAL_INFO } from '../constants';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Welcome to Vijaya Dental. How can I assist you with your oral health today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are a specialized medical assistant for Vijaya Dental Hospital in Gachibowli.
          Lead Doctor: ${HOSPITAL_INFO.doctor}.
          Expertise: Micro-Endodontics, Implants, Cosmetics.
          Tone: Reassuring, professional, and clinical but approachable.
          Address: ${HOSPITAL_INFO.address}.
          Instructions:
          1. Briefly answer dental queries.
          2. Recommend booking a consultation for diagnosis.
          3. Emphasize hygiene and modern technology.
          4. If pain is mentioned, suggest immediate clinical visit.`
        },
      });

      const botResponse = response.text || "I apologize, I'm having trouble connecting. Please contact the clinic at " + HOSPITAL_INFO.phone;
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Our digital assistant is currently unavailable. Please reach us directly at ' + HOSPITAL_INFO.phone }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[150]">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-slate-900 rounded-[1.5rem] shadow-2xl flex items-center justify-center text-white text-2xl hover:scale-110 active:scale-95 transition-all group"
        >
          <i className="fas fa-comment-dots group-hover:rotate-12 transition-transform"></i>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[380px] h-[600px] bg-white rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-slate-100 animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-sky-500 rounded-2xl flex items-center justify-center text-white">
                <i className="fas fa-stethoscope"></i>
              </div>
              <div>
                <h4 className="font-bold text-sm">Dental Assistant</h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Consulting Now</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-xl hover:bg-white/10 flex items-center justify-center transition-colors">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/50"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-5 py-4 rounded-[1.5rem] text-[13px] font-medium leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-sky-500 text-white rounded-tr-none'
                      : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-5 py-4 rounded-[1.5rem] rounded-tl-none border border-slate-100 flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-5 bg-white border-t border-slate-100">
            <div className="flex gap-3 bg-slate-50 rounded-2xl p-2 items-center focus-within:ring-2 focus-within:ring-sky-200 transition-all">
              <input
                type="text"
                placeholder="Ask about dental care..."
                className="flex-grow px-4 py-2 bg-transparent border-none focus:outline-none text-[13px] font-medium text-slate-600"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button
                onClick={handleSend}
                className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-sky-600 active:scale-90 transition-all"
              >
                <i className="fas fa-paper-plane text-xs"></i>
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4">AI-Guided Support Only</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;