
import React, { useState, useRef, useEffect } from 'react';
import { Camera, FileText, Printer, ScanSearch, Upload, CheckCircle2, Loader2, Sparkles, X, PlusCircle, CircleDollarSign, Zap } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const VisualScanner: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [isInterpreting, setIsInterpreting] = useState(false);
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCommitted, setIsCommitted] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    setIsScanning(true);
    setInterpretation(null);
    setCapturedImage(null);
    setIsCommitted(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access failed", err);
      setIsScanning(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsScanning(false);
  };

  const interpretImage = async (base64Data: string) => {
    setIsInterpreting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const imagePart = {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Data.split(',')[1],
        },
      };
      const textPart = { text: "Act as a school ERP assistant. Extract details from this document. If it is a receipt or bill, extract Name, Amount (in GHS/₵), and Items. If it is a student document, extract IDs. Return a professional summary. ALWAYS conclude with a line: 'Total Amount: [Value]'" };
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { parts: [imagePart, textPart] },
      });

      setInterpretation(response.text || "Could not interpret document.");
    } catch (err) {
      console.error("AI Interpretation failed", err);
      setInterpretation("Error connecting to Gemini AI.");
    } finally {
      setIsInterpreting(false);
    }
  };

  const commitToLedger = () => {
    if (!interpretation) return;
    const amountMatch = interpretation.match(/Total Amount: (\d+)/i);
    const amount = amountMatch ? amountMatch[1] : "0";
    
    window.dispatchEvent(new CustomEvent('abena:ledger', { 
       detail: { 
          description: `Visual Scan Record: ${interpretation.substring(0, 50)}...`, 
          amount: parseFloat(amount), 
          lang: 'EN' 
       } 
    }));
    setIsCommitted(true);
  };

  const captureAndProcess = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stopCamera();
        interpretImage(dataUrl);
      }
    }
  };

  useEffect(() => { return () => stopCamera(); }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
             Visual intelligence
          </h2>
          <p className="text-slate-500 font-medium mt-1">AI-powered document reading and direct ledger commitment.</p>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={startCamera}
             className="px-8 py-4 bg-indigo-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-indigo-100 hover:scale-105 transition-all flex items-center gap-2"
           >
             <Camera size={18} /> Initiate Scan
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div className="relative aspect-square bg-slate-900 rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white group">
          {isScanning ? (
            <>
              <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-80 h-80 border-4 border-indigo-400/30 rounded-[3rem] animate-pulse relative">
                   <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.8)] animate-[scan_2.5s_ease-in-out_infinite]"></div>
                </div>
              </div>
              <button 
                onClick={captureAndProcess}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center border-[6px] border-indigo-600 shadow-3xl hover:scale-110 transition-all active:scale-95"
              >
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                  <Camera size={32} />
                </div>
              </button>
            </>
          ) : capturedImage ? (
            <div className="relative w-full h-full">
               <img src={capturedImage} className="w-full h-full object-cover" alt="Captured" />
               <div className="absolute inset-0 bg-indigo-600/10 backdrop-blur-[2px]"></div>
               <button onClick={() => setCapturedImage(null)} className="absolute top-8 right-8 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all border border-white/20">
                  <X size={24}/>
               </button>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 bg-slate-50">
               <ScanSearch size={120} className="mb-6 opacity-5" />
               <p className="font-black text-slate-300 uppercase tracking-[0.3em] text-xs">Visual Port Closed</p>
               <button onClick={startCamera} className="mt-8 px-8 py-3 bg-white border border-slate-200 rounded-2xl font-black text-[10px] text-indigo-600 shadow-sm hover:bg-slate-50 transition-all uppercase tracking-widest">Connect Camera</button>
            </div>
          )}
        </div>

        <div className="space-y-8 flex flex-col h-full">
          <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm flex-1 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full"></div>
            
            <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4">
              <Sparkles className="text-indigo-500 animate-pulse" /> Interpretation Matrix
            </h3>

            {isInterpreting ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-6 text-slate-400">
                <div className="relative">
                   <Loader2 size={80} className="animate-spin text-indigo-500 opacity-20" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <Zap size={32} className="text-indigo-600" />
                   </div>
                </div>
                <div className="text-center">
                  <p className="font-black text-slate-800 text-lg uppercase tracking-widest">Abena AI Scanning...</p>
                  <p className="text-xs font-medium text-slate-400 mt-2">Extracting bilingual entities and BigCapital ledger tags.</p>
                </div>
              </div>
            ) : interpretation ? (
              <div className="flex-1 animate-in fade-in slide-in-from-top-6 duration-700">
                <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 mb-10 relative">
                  <pre className="whitespace-pre-wrap font-sans text-slate-700 leading-relaxed font-bold text-sm">
                    {interpretation}
                  </pre>
                  <div className="absolute -top-4 -right-4 bg-indigo-600 text-white p-3 rounded-2xl shadow-xl">
                     <FileText size={20} />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <button 
                     onClick={() => window.print()}
                     className="py-5 bg-white border border-slate-200 text-slate-700 rounded-3xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-slate-50 shadow-sm"
                   >
                     <Printer size={20} /> Generate Printout
                   </button>
                   <button 
                     onClick={commitToLedger}
                     disabled={isCommitted}
                     className={`py-5 text-white rounded-3xl font-black text-[10px] uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center gap-3 ${
                        isCommitted ? 'bg-emerald-500 shadow-emerald-100' : 'bg-indigo-600 shadow-indigo-100 hover:scale-105'
                     }`}
                   >
                     {isCommitted ? (
                        <>
                           <CheckCircle2 size={20} /> Confirmed to Finance
                        </>
                     ) : (
                        <>
                           <CircleDollarSign size={20} /> Commit to Ledger
                        </>
                     )}
                   </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 text-center">
                <FileText size={100} className="mb-6 opacity-5" />
                <p className="font-black text-xs uppercase tracking-[0.2em]">Point camera at any receipt or document to begin processing.</p>
              </div>
            )}
          </div>

          <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white flex items-center gap-10 overflow-hidden relative group">
            <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center shrink-0 border border-white/10 shadow-xl group-hover:scale-110 transition-all duration-700">
               <PlusCircle size={40} className="text-indigo-400" />
            </div>
            <div className="flex-1">
               <h4 className="font-black text-xl mb-1">Stock Integration</h4>
               <p className="text-xs text-slate-400 font-medium leading-relaxed">Reading school supply invoices? Committing to Visual Scan automatically increments Store & Inventory levels.</p>
            </div>
            <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl group-hover:scale-150 transition-all"></div>
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
      <style>{`
        @keyframes scan {
          0%, 100% { top: 0%; opacity: 0.1; }
          50% { top: 100%; opacity: 1; }
        }
        @media print {
          body * { visibility: hidden; }
          .bg-slate-50.p-10 { visibility: visible; position: absolute; top: 0; left: 0; width: 100%; border: none; padding: 0; }
        }
      `}</style>
    </div>
  );
};

export default VisualScanner;
