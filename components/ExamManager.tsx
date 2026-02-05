
import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  FilePlus, 
  Search, 
  Save, 
  GraduationCap, 
  ChevronRight, 
  FileText, 
  Printer, 
  X,
  TrendingUp,
  Award
} from 'lucide-react';

interface StudentResult {
  subject: string;
  marks: number;
  maxMarks: number;
  grade: string;
  comments: string;
}

const ExamManager: React.FC = () => {
  const [view, setView] = useState<'input' | 'reports'>('input');
  const [selectedClass, setSelectedClass] = useState('10A');
  const [subject, setSubject] = useState('Mathematics');
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<string | null>(null);

  const students = [
    { id: '1', name: 'Alice Thompson', currentScore: 85 },
    { id: '2', name: 'James Wilson', currentScore: 72 },
    { id: '3', name: 'Sarah Parker', currentScore: 94 },
    { id: '4', name: 'Michael Chen', currentScore: 61 },
  ];

  // Mock data for report card aggregation
  const getMockResults = (studentId: string): StudentResult[] => [
    { subject: 'Mathematics', marks: 85, maxMarks: 100, grade: 'A', comments: 'Excellent logic.' },
    { subject: 'Physics', marks: 78, maxMarks: 100, grade: 'B+', comments: 'Strong understanding of concepts.' },
    { subject: 'English', marks: 92, maxMarks: 100, grade: 'A+', comments: 'Exceptional communication skills.' },
    { subject: 'Biology', marks: 88, maxMarks: 100, grade: 'A', comments: 'Very consistent performance.' },
    { subject: 'History', marks: 74, maxMarks: 100, grade: 'B', comments: 'Needs more focus on dates.' },
  ];

  const handlePrint = () => {
    window.print();
  };

  const renderReportCard = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return null;
    const results = getMockResults(studentId);
    const totalMarks = results.reduce((acc, r) => acc + r.marks, 0);
    const avgPercentage = (totalMarks / (results.length * 100)) * 100;

    return (
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-md z-[110] flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl relative print:shadow-none print:rounded-none print:m-0 print:w-full animate-in zoom-in-95 duration-200">
          {/* Header Actions */}
          <div className="absolute top-6 right-6 flex gap-3 print:hidden">
            <button 
              onClick={handlePrint}
              className="p-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
            >
              <Printer size={20} /> Print Report
            </button>
            <button 
              onClick={() => setSelectedStudentForReport(null)}
              className="p-3 bg-white text-slate-400 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Report Content */}
          <div className="p-12 print:p-8" id="printable-report">
            {/* School Branding */}
            <div className="flex justify-between items-start border-b-4 border-indigo-600 pb-8 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-3xl">E</div>
                <div>
                  <h1 className="text-3xl font-black text-slate-800 tracking-tight">EduCat Open School</h1>
                  <p className="text-slate-500 font-medium">Empowering Future Generations Through Innovation</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-800">Academic Year: 2024-2025</p>
                <p className="text-slate-500">Term: Final Examination</p>
              </div>
            </div>

            {/* Student Details */}
            <div className="grid grid-cols-3 gap-8 mb-10 bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Student Name</p>
                <p className="text-lg font-bold text-slate-800">{student.name}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Roll Number</p>
                <p className="text-lg font-bold text-slate-800">EDU-100{student.id}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Class & Section</p>
                <p className="text-lg font-bold text-slate-800">{selectedClass}</p>
              </div>
            </div>

            {/* Performance Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden mb-10">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="px-6 py-4 text-left font-bold uppercase text-xs">Subject</th>
                    <th className="px-6 py-4 text-center font-bold uppercase text-xs">Marks Obtained</th>
                    <th className="px-6 py-4 text-center font-bold uppercase text-xs">Max Marks</th>
                    <th className="px-6 py-4 text-center font-bold uppercase text-xs">Grade</th>
                    <th className="px-6 py-4 text-left font-bold uppercase text-xs">Teacher's Comments</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.map((r, idx) => (
                    <tr key={idx} className="hover:bg-indigo-50/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-700">{r.subject}</td>
                      <td className="px-6 py-4 text-center font-mono font-bold">{r.marks}</td>
                      <td className="px-6 py-4 text-center font-mono text-slate-400">{r.maxMarks}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg font-black">{r.grade}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 italic">"{r.comments}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Result Summary */}
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Grand Total</span>
                  <span className="font-bold text-slate-800">{totalMarks} / 500</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Average Percentage</span>
                  <span className="font-bold text-indigo-600">{avgPercentage.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Rank in Class</span>
                  <span className="font-bold text-slate-800">04 / 32</span>
                </div>
              </div>
              <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 relative overflow-hidden">
                <TrendingUp className="absolute -right-4 -bottom-4 text-indigo-100 w-32 h-32" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-indigo-700 mb-2">
                    <Award size={20} />
                    <span className="font-black uppercase tracking-wider text-xs">Academic Merit</span>
                  </div>
                  <p className="text-indigo-900 font-bold text-lg mb-1">Distinction Achieved</p>
                  <p className="text-indigo-700 text-sm leading-relaxed">Alice has shown remarkable growth this term, particularly in language and creative arts. Keep up the momentum!</p>
                </div>
              </div>
            </div>

            {/* Signature Area */}
            <div className="mt-20 flex justify-between">
              <div className="text-center w-48 border-t border-slate-300 pt-4">
                <p className="font-bold text-slate-800">Class Teacher</p>
              </div>
              <div className="text-center w-48 border-t border-slate-300 pt-4">
                <p className="font-bold text-slate-800">Principal</p>
              </div>
              <div className="text-center w-48 border-t border-slate-300 pt-4">
                <p className="font-bold text-slate-800">Guardian</p>
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @media print {
            body * {
              visibility: hidden;
            }
            #printable-report, #printable-report * {
              visibility: visible;
            }
            #printable-report {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              padding: 0 !important;
            }
          }
        `}</style>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Examination Center</h2>
          <p className="text-slate-500">Schedule assessments and generate report cards.</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button 
            onClick={() => setView('input')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              view === 'input' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Marks Entry
          </button>
          <button 
            onClick={() => setView('reports')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              view === 'reports' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            Report Cards
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-700">
              <ClipboardCheck size={20} className="text-indigo-500" /> Configuration
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Class</label>
                <select 
                  className="w-full mt-1 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500"
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                >
                  <option>9C</option>
                  <option>10A</option>
                  <option>11B</option>
                  <option>12A</option>
                </select>
              </div>
              {view === 'input' && (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Subject</label>
                  <select 
                    className="w-full mt-1 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option>Mathematics</option>
                    <option>Physics</option>
                    <option>English Literature</option>
                    <option>Biology</option>
                  </select>
                </div>
              )}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Exam Term</label>
                <select className="w-full mt-1 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500">
                  <option>Mid-Term I</option>
                  <option>Final Examination</option>
                  <option>Unit Test 4</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="bg-indigo-900 p-6 rounded-3xl text-white shadow-lg overflow-hidden relative">
            <div className="relative z-10">
              <h4 className="font-bold mb-2">Voice Entry Enabled</h4>
              <p className="text-indigo-200 text-sm">Say student names followed by marks to enter results hands-free.</p>
            </div>
            <Award className="absolute -right-4 -bottom-4 text-white/10 w-24 h-24" />
          </div>
        </div>

        <div className="lg:col-span-3">
          {view === 'input' ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="font-bold text-lg">Results Input: {subject} ({selectedClass})</h3>
                <div className="flex gap-2 w-full sm:w-auto">
                   <button className="flex-1 sm:flex-none px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200">Reset</button>
                   <button className="flex-1 sm:flex-none px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-100">
                     <Save size={16} /> Save Scores
                   </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Student</th>
                      <th className="px-6 py-4 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Roll No</th>
                      <th className="px-6 py-4 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">Marks (Max 100)</th>
                      <th className="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {students.map(s => (
                      <tr key={s.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                              <GraduationCap size={16} />
                            </div>
                            <span className="font-semibold text-slate-700">{s.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center font-mono text-sm text-slate-500">100{s.id}</td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center">
                            <input 
                              type="number" 
                              defaultValue={s.currentScore}
                              className="w-20 text-center px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500 transition-all"
                            />
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            s.currentScore >= 40 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {s.currentScore >= 40 ? 'Passed' : 'Fail'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {students.map(s => (
                <div key={s.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-indigo-500 transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                      <FileText size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-lg">{s.name}</h4>
                      <p className="text-sm text-slate-500">Grade {selectedClass} • Final Term</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedStudentForReport(s.id)}
                    className="p-3 bg-slate-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Render the modal if a student is selected */}
      {selectedStudentForReport && renderReportCard(selectedStudentForReport)}
    </div>
  );
};

export default ExamManager;
