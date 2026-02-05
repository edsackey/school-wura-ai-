
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff, Volume2, Sparkles, Activity, Globe, MessageCircle, ShieldCheck, Zap, Languages, Loader2 } from 'lucide-react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { AppSection, UserRole } from '../types';

interface VoiceAssistantProps {
  onCommand: (command: string) => void;
  currentSection: AppSection;
  userRole: UserRole;
}

const AbenaAI: React.FC<VoiceAssistantProps> = ({ onCommand, currentSection, userRole }) => {
  const [isActive, setIsActive] = useState(false);
  const [aiStatus, setAiStatus] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [transcript, setTranscript] = useState('');
  const [translation, setTranslation] = useState('');
  const [currentLang, setCurrentLang] = useState<'EN' | 'TWI' | 'HAUSA'>('EN');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const nextStartTimeRef = useRef<number>(0);
  const transcriptionRef = useRef('');

  const decodeBase64 = (base64: string) => {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  };

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const createAudioBuffer = async (data: Uint8Array, ctx: AudioContext) => {
    const dataInt16 = new Int16Array(data.buffer);
    const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < dataInt16.length; i++) channelData[i] = dataInt16[i] / 32768.0;
    return buffer;
  };

  const stopVoiceSession = useCallback(() => {
    if (sessionRef.current) sessionRef.current.close();
    sourcesRef.current.forEach(s => { try { s.stop(); } catch(e) {} });
    sourcesRef.current.clear();
    setIsActive(false);
    setAiStatus('idle');
    setTranscript('');
    setTranslation('');
    transcriptionRef.current = '';
  }, []);

  const startVoiceSession = async (initiate = false) => {
    try {
      setAiStatus('listening');
      setIsActive(true);
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const inputContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            const source = inputContext.createMediaStreamSource(stream);
            const scriptProcessor = inputContext.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              const base64 = encode(new Uint8Array(int16.buffer));
              sessionPromise.then(s => s.sendRealtimeInput({ media: { data: base64, mimeType: 'audio/pcm;rate=16000' } }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputContext.destination);

            if (initiate) {
              // Note: Starting trigger is handled by systemInstruction
            }
          },
          onmessage: async (msg: LiveServerMessage) => {
            // Handle transcriptions
            if (msg.serverContent?.inputTranscription) {
              const text = msg.serverContent.inputTranscription.text;
              transcriptionRef.current += ' ' + text;
              setTranscript(transcriptionRef.current);
              
              // Lang detection logic
              if (text.toLowerCase().includes('ete sen') || text.toLowerCase().includes('wo ho te sen')) setCurrentLang('TWI');
              else if (text.toLowerCase().includes('sannu') || text.toLowerCase().includes('lafia')) setCurrentLang('HAUSA');
              else setCurrentLang('EN');
            }

            // Handle generated audio response
            const base64Audio = msg.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && audioContextRef.current) {
              setAiStatus('speaking');
              const buffer = await createAudioBuffer(decodeBase64(base64Audio), audioContextRef.current);
              const source = audioContextRef.current.createBufferSource();
              source.buffer = buffer;
              source.connect(audioContextRef.current.destination);
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, audioContextRef.current.currentTime);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setAiStatus('listening');
              };
            }

            // Handle turn completion & logic triggers
            if (msg.serverContent?.turnComplete) {
              const fullCommand = transcriptionRef.current.trim();
              if (fullCommand) {
                 onCommand(fullCommand);
                 
                 // Deep Logic Triggers: Bilingual Ledger & Store
                 const lower = fullCommand.toLowerCase();
                 if (lower.includes('record') || lower.includes('₵') || lower.includes('ghs')) {
                    const amountMatch = lower.match(/\d+/);
                    const amount = amountMatch ? amountMatch[0] : '0';
                    window.dispatchEvent(new CustomEvent('abena:ledger', { 
                       detail: { 
                          description: fullCommand, 
                          amount: parseFloat(amount), 
                          lang: currentLang 
                       } 
                    }));
                 }
              }
              transcriptionRef.current = '';
              setTranscript('');
            }
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
          systemInstruction: `You are Abena AI 2.0 Pro.
          ROLE: Bilingual Assistant for the EduCat School Management System.
          CAPABILITIES: 
          1. AUTO-LISTENING: You always listen and automatically respond.
          2. TRANSLATION: You understand English, Twi, and Hausa perfectly. 
          3. BILINGUAL LEDGER: If a user says "Record ₵50 for Sarah" in Twi, you translate to English for the ledger but confirm in Twi.
          4. MOJALOOP & BIGCAPITAL: You understand accounting terms and interoperable payments.
          5. VISUAL AI: You can prompt the user to "Open Visual Scan" to read a physical receipt.
          
          Voice Confirmation: Always keep confirmations brief and helpful. 
          "Okay, recording ₵50 tuition fee for Alice Thompson."
          "Me nsa aka ₵50 no, mede bɛhyɛ Alice Thompson kyerɛw nhoma no mu."`,
          inputAudioTranscription: {},
          outputAudioTranscription: {}
        }
      });
      
      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error("Voice AI session failed", err);
      setIsActive(false);
    }
  };

  useEffect(() => { return () => stopVoiceSession(); }, [stopVoiceSession]);

  return (
    <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end gap-6">
      {isActive && (
        <div className="bg-white p-10 rounded-[4rem] shadow-[0_45px_100px_-12px_rgba(0,0,0,0.18)] border border-indigo-50 w-[420px] animate-in slide-in-from-bottom-12 duration-700 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-indigo-50">
             <div className={`h-full bg-indigo-600 transition-all duration-300 ${aiStatus === 'speaking' ? 'w-full' : 'w-1/3 animate-pulse'}`}></div>
          </div>
          
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Sparkles size={24} className={aiStatus === 'thinking' ? 'animate-spin' : ''} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Abena AI 2.0</span>
                <span className="text-sm font-black text-slate-800 flex items-center gap-2">
                   Hands-Free Accounting
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100">
               <Languages size={14} className="text-indigo-600" />
               <span className="text-[10px] font-black text-indigo-700 uppercase">{currentLang} MODE</span>
            </div>
          </div>

          <div className="h-44 flex flex-col items-center justify-center bg-slate-900 rounded-[3rem] mb-8 p-8 relative group overflow-hidden shadow-inner">
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
             
             {aiStatus === 'listening' && (
               <div className="flex items-center gap-3">
                 {[1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
                   <div 
                     key={i} 
                     className="w-2.5 bg-indigo-500 rounded-full animate-waveform shadow-glow" 
                     style={{
                       height: `${Math.random() * 80 + 20}px`,
                       animationDelay: `${i * 0.05}s`,
                       animationDuration: '0.4s'
                     }}
                   ></div>
                 ))}
               </div>
             )}
             {aiStatus === 'speaking' && (
               <div className="relative text-center">
                 <div className="absolute inset-0 bg-indigo-500/30 rounded-full blur-[60px] animate-pulse scale-150"></div>
                 <Activity className="text-white relative z-10 scale-[3.5]" size={32} />
                 <p className="mt-12 text-[10px] font-black text-indigo-400 uppercase tracking-widest relative z-10">Responding bilingually...</p>
               </div>
             )}
             
             <div className="absolute bottom-4 left-8 right-8 flex justify-between items-center opacity-40">
                <span className="text-[8px] font-black text-white uppercase tracking-[0.4em]">Gemini 2.5 Multi-Modal</span>
                <Zap size={14} className="text-amber-400" />
             </div>
          </div>

          <div className="min-h-[80px] bg-slate-50/50 p-6 rounded-3xl border border-slate-100 mb-8 flex items-start gap-4">
             <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                <Globe size={16} className="text-indigo-400" />
             </div>
             <p className="text-sm text-slate-700 leading-relaxed font-bold">
               {transcript ? transcript : (
                 <span className="text-slate-300 italic">"Abena, record ₵100 for school uniform..."</span>
               )}
             </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => stopVoiceSession()}
              className="py-4 bg-slate-100 text-slate-500 rounded-[2rem] text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
            >
              <MicOff size={16} /> Close Hub
            </button>
            <div className="flex items-center gap-2 px-6 py-4 bg-emerald-50 text-emerald-600 rounded-[2rem] text-[10px] font-black uppercase tracking-widest border border-emerald-100 shadow-sm">
               <ShieldCheck size={16} /> Auto-Sync Active
            </div>
          </div>
        </div>
      )}
      
      <button 
        onClick={isActive ? stopVoiceSession : () => startVoiceSession()}
        className={`w-28 h-28 rounded-[3.5rem] flex items-center justify-center shadow-[0_50px_100px_-15px_rgba(0,0,0,0.35)] transition-all duration-700 transform group relative ${
          isActive 
            ? 'bg-rose-500 text-white rotate-90 scale-110' 
            : 'bg-indigo-600 text-white hover:scale-110 hover:rounded-[3rem] shadow-indigo-200'
        }`}
      >
        <div className={`absolute inset-0 rounded-[3.5rem] border-[12px] border-white/20 ${isActive ? 'animate-ping' : 'group-hover:animate-pulse'}`}></div>
        {isActive ? <MicOff size={48} /> : <Mic size={48} />}
        
        {!isActive && (
          <div className="absolute -top-3 -right-3 w-10 h-10 bg-emerald-500 border-4 border-white rounded-3xl flex items-center justify-center shadow-2xl">
             <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        )}
      </button>

      <style>{`
        @keyframes waveform {
          0%, 100% { transform: scaleY(1); opacity: 0.3; }
          50% { transform: scaleY(2.5); opacity: 1; }
        }
        .animate-waveform {
          animation: waveform infinite ease-in-out;
        }
        .shadow-glow {
           box-shadow: 0 0 15px rgba(99, 102, 241, 0.5);
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default AbenaAI;
