
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  MoreVertical, 
  GraduationCap, 
  Download, 
  Camera, 
  Upload, 
  X, 
  Check, 
  RefreshCcw, 
  User,
  FileSpreadsheet,
  AlertCircle,
  FileDown,
  Loader2,
  Sparkles,
  CreditCard,
  Bus,
  Utensils,
  Wallet
} from 'lucide-react';

const StudentManager: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isMassEnrolling, setIsMassEnrolling] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [excelFile, setExcelFile] = useState<File | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const excelInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Expanded student mock data with multiple fee statuses
  const students = [
    { 
      id: '1', 
      name: 'Alice Thompson', 
      grade: '10A', 
      roll: '1001', 
      status: 'present', 
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
      payments: {
        tuition: 'Paid',
        transport: 'Paid',
        canteen: 'Paid',
        other: 'Paid'
      }
    },
    { 
      id: '2', 
      name: 'James Wilson', 
      grade: '10A', 
      roll: '1002', 
      status: 'absent', 
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
      payments: {
        tuition: 'Pending',
        transport: 'Overdue',
        canteen: 'Paid',
        other: 'Pending'
      }
    },
    { 
      id: '3', 
      name: 'Sarah Parker', 
      grade: '11B', 
      roll: '1120', 
      status: 'present', 
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      payments: {
        tuition: 'Paid',
        transport: 'N/A',
        canteen: 'Pending',
        other: 'Paid'
      }
    },
    { 
      id: '4', 
      name: 'Michael Chen', 
      grade: '9C', 
      roll: '905', 
      status: 'late', 
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      payments: {
        tuition: 'Overdue',
        transport: 'Paid',
        canteen: 'Overdue',
        other: 'Overdue'
      }
    },
    { 
      id: '5', 
      name: 'Elena Rodriguez', 
      grade: '12A', 
      roll: '1201', 
      status: 'present', 
      photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
      payments: {
        tuition: 'Paid',
        transport: 'Paid',
        canteen: 'Paid',
        other: 'Paid'
      }
    },
  ];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        setIsCameraActive(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExcelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setExcelFile(file);
    }
  };

  const startCamera = useCallback(async () => {
    setIsCameraActive(true);
    setPreviewImage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 400, height: 400 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera", err);
      setIsCameraActive(false);
      alert("Could not access camera. Please check permissions.");
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  }, []);

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setPreviewImage(dataUrl);
        stopCamera();
      }
    }
  };

  const closeEnrollment = () => {
    stopCamera();
    setIsEnrolling(false);
    setPreviewImage(null);
  };

  const handleProcessExcel = async () => {
    if (!excelFile) return;
    setUploadProgress(0);
    
    window.dispatchEvent(new CustomEvent('abena:action', { 
      detail: `Academic: Processing Excel file ${excelFile.name}. Preparing ledger sync.` 
    }));

    for (let i = 0; i <= 100; i += 20) {
      setUploadProgress(i);
      await new Promise(r => setTimeout(r, 600));
    }

    setTimeout(() => {
      setIsMassEnrolling(false);
      setExcelFile(null);
      setUploadProgress(null);
      alert("Mass enrollment complete! 24 students added to Academic Registry.");
    }, 500);
  };

  useEffect(() => {
    const handleVoiceAction = (e: any) => {
      const cmd = e.detail as string;
      if (cmd.includes('STUDENT_ENROLL')) {
        setIsEnrolling(true);
      } else if (cmd.includes('EXCEL') || cmd.includes('MASS')) {
        setIsMassEnrolling(true);
      }
    };

    window.addEventListener('abena:action', handleVoiceAction);
    return () => window.removeEventListener('abena:action', handleVoiceAction);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.roll.includes(searchTerm)
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Pending': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Overdue': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'N/A': return 'bg-slate-50 text-slate-400 border-slate-100';
      default: return 'bg-slate-50 text-slate-400 border-slate-100';
    }
  };

  const StatusChip = ({ label, icon: Icon, status }: { label: string, icon: any, status: string }) => (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all ${getStatusStyle(status)}`}>
      <Icon size={12} strokeWidth={3} />
      <span className="hidden xl:inline">{label}:</span>
      <span>{status}</span>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative pb-20">
      {/* Excel Mass Enrollment Modal */}
      {isMassEnrolling && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden border border-slate-100">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-indigo-600 text-white">
              <div>
                <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                  <FileSpreadsheet /> Excel Mass Enrollment
                </h3>
                <p className="text-indigo-100 text-sm font-medium mt-1">Batch enroll students from any spreadsheet.</p>
              </div>
              <button onClick={() => setIsMassEnrolling(false)} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-10 space-y-8">
              <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl flex items-start gap-4">
                 <AlertCircle className="text-amber-500 shrink-0" size={24} />
                 <div>
                    <p className="text-amber-900 font-bold text-sm">Template Requirement</p>
                    <p className="text-amber-700 text-xs mt-1 leading-relaxed">Please ensure your Excel columns match our standard schema: [Name], [Grade], [Section], [Parent Contact], [Roll ID].</p>
                 </div>
              </div>

              <div className={`relative border-4 border-dashed rounded-[2.5rem] p-12 text-center transition-all ${excelFile ? 'border-indigo-500 bg-indigo-50/30' : 'border-slate-100 hover:border-indigo-300'}`}>
                <input type="file" ref={excelInputRef} className="hidden" accept=".xlsx, .xls, .csv" onChange={handleExcelChange} />
                
                {uploadProgress !== null ? (
                  <div className="py-6 space-y-6">
                    <Loader2 size={64} className="mx-auto text-indigo-600 animate-spin" />
                    <div className="space-y-2">
                       <p className="font-black text-slate-800 text-xl tracking-tight">Processing Batch Data...</p>
                       <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                          <div className="bg-indigo-600 h-full transition-all duration-300" style={{width: `${uploadProgress}%`}}></div>
                       </div>
                       <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{uploadProgress}% SYNCED WITH BIGCAPITAL</p>
                    </div>
                  </div>
                ) : excelFile ? (
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center text-indigo-600 mb-4">
                       <FileSpreadsheet size={40} />
                    </div>
                    <p className="font-black text-slate-800 text-lg mb-1">{excelFile.name}</p>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{(excelFile.size / 1024).toFixed(1)} KB • Ready for Import</p>
                    <button onClick={() => setExcelFile(null)} className="mt-4 text-rose-500 text-xs font-black uppercase tracking-widest hover:underline">Remove File</button>
                  </div>
                ) : (
                  <div onClick={() => excelInputRef.current?.click()} className="cursor-pointer group">
                    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-inner">
                       <Upload size={32} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                    </div>
                    <p className="text-xl font-black text-slate-800 tracking-tight">Select your spreadsheet</p>
                    <p className="text-sm text-slate-400 font-medium mt-1">or drag and drop file here</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                 <button className="flex-1 py-4 px-6 bg-slate-50 border border-slate-100 rounded-3xl text-slate-600 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-100 transition-all">
                    <FileDown size={18} /> Download Template
                 </button>
                 <button 
                   onClick={handleProcessExcel}
                   disabled={!excelFile || uploadProgress !== null}
                   className="flex-2 w-2/3 py-4 bg-indigo-600 text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-indigo-100 hover:scale-[1.02] disabled:opacity-30 disabled:shadow-none transition-all flex items-center justify-center gap-2"
                 >
                    {uploadProgress !== null ? 'Syncing Ledger...' : 'Analyze & Commit Import'}
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manual Enrollment Modal */}
      {isEnrolling && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-800">New Student Enrollment</h3>
              <button onClick={closeEnrollment} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="relative group">
                  <div className="w-40 h-40 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden transition-all group-hover:border-indigo-400 shadow-inner">
                    {isCameraActive ? (
                      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform -scale-x-100" />
                    ) : previewImage ? (
                      <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center text-slate-300">
                        <User size={64} strokeWidth={1.5} />
                        <span className="text-[10px] font-bold mt-2 uppercase tracking-widest text-slate-400">Add Student Photo</span>
                      </div>
                    )}
                  </div>
                  {!isCameraActive && (
                    <button onClick={startCamera} className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-600 text-white rounded-xl shadow-lg flex items-center justify-center hover:bg-indigo-700 transition-all border-4 border-white">
                      <Camera size={18} />
                    </button>
                  )}
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                </div>
                <div className="text-center">
                  <p className="font-bold text-slate-700">Student Profile Photo</p>
                  <p className="text-xs text-slate-400 mt-1">Recommended: JPG or PNG, max 2MB</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                  <input type="text" placeholder="e.g. John Doe" className="w-full px-4 py-2 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Grade/Section</label>
                  <input type="text" placeholder="e.g. 10A" className="w-full px-4 py-2 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm" />
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
              <button onClick={closeEnrollment} className="flex-1 py-3 text-slate-500 font-bold text-sm hover:text-slate-700">Cancel</button>
              <button className="flex-2 w-2/3 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 flex items-center justify-center gap-2">
                <Check size={18} /> Confirm Enrollment
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Academic Registry</h2>
          <p className="text-slate-500 font-medium">Global student record hub with integrated financial tracking.</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <button onClick={() => setIsMassEnrolling(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
            <FileSpreadsheet size={18} className="text-indigo-600" /> Excel Mass Enrollment
          </button>
          <button onClick={() => setIsEnrolling(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
            <Plus size={18} /> Enroll Student
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-indigo-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, roll number, or grade..." 
            className="w-full pl-12 pr-6 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 font-medium text-sm transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="p-4 border border-slate-100 rounded-2xl text-slate-400 hover:bg-slate-50 hover:text-indigo-600 transition-all"><Filter size={22} /></button>
          <select className="px-6 py-3 bg-slate-50 border-none rounded-2xl text-xs font-black uppercase tracking-widest text-slate-600 focus:ring-2 focus:ring-indigo-500 cursor-pointer">
            <option>All Grades</option>
            <option>Grade 9</option>
            <option>Grade 10</option>
            <option>Grade 11</option>
          </select>
        </div>
      </div>

      {/* Registry Table */}
      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left min-w-[1000px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student Info</th>
              <th className="px-6 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Roll ID</th>
              <th className="px-6 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance</th>
              <th className="px-6 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Financial Records (Payment Matrix)</th>
              <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-10 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-[1.5rem] bg-indigo-50 flex items-center justify-center overflow-hidden border-2 border-slate-100 group-hover:border-indigo-200 transition-all shadow-sm">
                      <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-base font-black text-slate-800 leading-tight">{student.name}</p>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Grade {student.grade}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6 text-sm text-slate-500 font-black tracking-widest font-mono">EDU-2024-{student.id}</td>
                <td className="px-6 py-6">
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 w-fit ${
                    student.status === 'present' ? 'bg-green-100 text-green-700' : 
                    student.status === 'absent' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      student.status === 'present' ? 'bg-green-500' : 
                      student.status === 'absent' ? 'bg-red-500' : 'bg-amber-500'
                    }`} />
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex flex-wrap gap-2">
                    <StatusChip label="Tuition" icon={CreditCard} status={student.payments.tuition} />
                    <StatusChip label="Transport" icon={Bus} status={student.payments.transport} />
                    <StatusChip label="Canteen" icon={Utensils} status={student.payments.canteen} />
                    <StatusChip label="Others" icon={Wallet} status={student.payments.other} />
                  </div>
                </td>
                <td className="px-10 py-6 text-center">
                  <button className="p-3 text-slate-300 hover:text-indigo-600 hover:bg-white rounded-2xl transition-all shadow-sm group-hover:shadow-indigo-100">
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Visual Indicator Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-emerald-50 p-6 rounded-[2.5rem] border border-emerald-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg">
               <Check size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-emerald-600 tracking-widest">Financial Health</p>
               <p className="text-lg font-black text-emerald-900 leading-tight">64% Paid Full Term</p>
            </div>
         </div>
         <div className="bg-amber-50 p-6 rounded-[2.5rem] border border-amber-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500 text-white rounded-2xl flex items-center justify-center shadow-lg">
               <RefreshCcw className="animate-spin-slow" size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest">Pending Collections</p>
               <p className="text-lg font-black text-amber-900 leading-tight">₵42,500.00 Outstanding</p>
            </div>
         </div>
         <div className="bg-indigo-50 p-6 rounded-[2.5rem] border border-indigo-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-500 text-white rounded-2xl flex items-center justify-center shadow-lg">
               <Sparkles size={24} />
            </div>
            <div>
               <p className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">Scholarship Hub</p>
               <p className="text-lg font-black text-indigo-900 leading-tight">12 Active Awards</p>
            </div>
         </div>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default StudentManager;
