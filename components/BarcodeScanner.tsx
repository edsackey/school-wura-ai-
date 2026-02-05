
import React, { useState, useRef, useEffect } from 'react';
import { Camera, Scan, User, CheckCircle2, XCircle, Info, RefreshCcw } from 'lucide-react';

const BarcodeScanner: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [mode, setMode] = useState<'attendance' | 'inventory' | 'payment'>('attendance');
  const [feedback, setFeedback] = useState<{status: 'success' | 'error' | null, message: string}>({status: null, message: ''});
  const videoRef = useRef<HTMLVideoElement>(null);

  const startScanning = async () => {
    setIsScanning(true);
    setScanResult(null);
    setFeedback({status: null, message: ''});
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera", err);
      setIsScanning(false);
      setFeedback({status: 'error', message: 'Camera permission denied or not available.'});
    }
  };

  const stopScanning = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsScanning(false);
  };

  const handleManualScan = () => {
    // Simulate a successful scan
    const mockId = Math.random().toString(36).substring(7).toUpperCase();
    processScan(mockId);
  };

  const processScan = (id: string) => {
    setScanResult(id);
    stopScanning();
    
    // Simulate real-time lookup
    if (mode === 'attendance') {
      setFeedback({
        status: 'success',
        message: `Attendance recorded for: Student STU-${id}. Check-in successful.`
      });
    } else if (mode === 'inventory') {
      setFeedback({
        status: 'success',
        message: `Inventory updated: Item SKU-${id}. 1 unit deducted.`
      });
    }
  };

  useEffect(() => {
    return () => stopScanning();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Barcode & QR Scanner</h2>
          <p className="text-slate-500">Real-time interpretation for attendance, canteen, and inventory.</p>
        </div>
        
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          {(['attendance', 'inventory', 'payment'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === m ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Scanner Viewport */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden relative aspect-video shadow-2xl group">
          {isScanning ? (
            <>
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-16 border-2 border-indigo-400 rounded-2xl animate-pulse">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-indigo-500 -translate-x-1 -translate-y-1"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-indigo-500 translate-x-1 -translate-y-1"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-indigo-500 -translate-x-1 translate-y-1"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-indigo-500 translate-x-1 translate-y-1"></div>
                </div>
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-indigo-500/50 animate-[scan_2s_ease-in-out_infinite]"></div>
              </div>
              <button 
                onClick={stopScanning}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full font-medium hover:bg-white/30 transition-all"
              >
                Stop Camera
              </button>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-4">
              <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center">
                <Camera size={32} />
              </div>
              <p className="font-medium">Camera is inactive</p>
              <button 
                onClick={startScanning}
                className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
              >
                <Scan size={20} /> Start Scanning
              </button>
              <button 
                onClick={handleManualScan}
                className="text-sm text-slate-500 hover:text-indigo-400 transition-colors"
              >
                Simulate Manual Scan
              </button>
            </div>
          )}
        </div>

        {/* Results & Metadata */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[400px] flex flex-col">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Info size={24} className="text-indigo-500" />
              Scan Intelligence
            </h3>

            {feedback.status ? (
              <div className={`p-6 rounded-2xl border-2 mb-6 ${
                feedback.status === 'success' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-start gap-4">
                  {feedback.status === 'success' ? (
                    <CheckCircle2 size={32} className="text-green-500 shrink-0" />
                  ) : (
                    <XCircle size={32} className="text-red-500 shrink-0" />
                  )}
                  <div>
                    <h4 className={`font-bold text-lg ${feedback.status === 'success' ? 'text-green-800' : 'text-red-800'}`}>
                      {feedback.status === 'success' ? 'Processed Successfully' : 'Action Failed'}
                    </h4>
                    <p className={`mt-1 ${feedback.status === 'success' ? 'text-green-700' : 'text-red-700'}`}>
                      {feedback.message}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 text-center">
                <Scan size={64} className="mb-4 opacity-10" />
                <p>Waiting for scan input...</p>
                <p className="text-sm">Position QR/Barcode clearly in frame</p>
              </div>
            )}

            {scanResult && feedback.status === 'success' && (
              <div className="space-y-4 animate-in slide-in-from-top-2">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-lg border flex items-center justify-center">
                    <User size={32} className="text-slate-300" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Scanned ID</p>
                    <p className="font-mono text-xl font-bold text-slate-700">{scanResult}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase">Linked to BigCapital</span>
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">Live GPS</span>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => { setScanResult(null); setFeedback({status: null, message: ''}); startScanning(); }}
                  className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCcw size={18} /> Next Scan
                </button>
              </div>
            )}
          </div>

          <div className="bg-indigo-900 p-6 rounded-3xl text-white shadow-lg overflow-hidden relative">
            <div className="relative z-10">
              <h4 className="font-bold mb-2">Pro Tip: Hardware Scanners</h4>
              <p className="text-indigo-200 text-sm">
                EduCat supports USB and Bluetooth handheld scanners out of the box. Simply plug in and focus the cursor in the global search bar for instant lookup.
              </p>
            </div>
            <Scan size={120} className="absolute -right-4 -bottom-4 text-white/10 rotate-12" />
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(-100px); }
          50% { transform: translateY(100px); }
        }
      `}</style>
    </div>
  );
};

export default BarcodeScanner;
