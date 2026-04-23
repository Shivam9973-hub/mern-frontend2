import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

import { Plus, Trash2, ArrowLeft, Save, Sparkles } from 'lucide-react';

export default function AddSemester() {
  const [semesterNumber, setSemesterNumber] = useState(1);
  const [subjects, setSubjects] = useState([{ name: '', credits: 3, grade: 'A+', type: 'theory' }]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleAddSubject = () => {
    setSubjects([...subjects, { name: '', credits: 3, grade: 'A+', type: 'theory' }]);
  };

  const handleRemoveSubject = (index) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const handleChange = (index, field, value) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = field === 'credits' ? Number(value) : value;
    setSubjects(newSubjects);
  };

  const gradeMap = {
    'A+': 10, 'A': 9, 'B': 8, 'C': 7, 'D': 6, 'E': 5, 'F': 0
  };

  const calculateSgpa = (subjects) => {
    let totalCredits = 0;
    let totalPoints = 0;
    subjects.forEach(sub => {
      totalCredits += Number(sub.credits);
      let gradeStr = String(sub.grade).toUpperCase();
      const point = gradeMap[gradeStr] !== undefined ? gradeMap[gradeStr] : Number(sub.grade);
      let finalPoint = isNaN(point) ? 0 : point;
      totalPoints += (Number(sub.credits) * finalPoint);
    });
    return totalCredits > 0 ? Number((totalPoints / totalCredits).toFixed(2)) : 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/semester/add', { semesterNumber, subjects });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add semester');
    }
  };

  return (
    <div className="flex-1 bg-[#0B1120] text-slate-200 py-12 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 font-semibold bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50 hover:border-slate-600 shadow-sm w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>

        <div className="bg-slate-800/40 backdrop-blur-xl rounded-[2rem] border border-slate-700/50 shadow-2xl shadow-blue-900/10 overflow-hidden ring-1 ring-white/5">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-10 border-b border-slate-700/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <h2 className="text-4xl font-black text-white flex items-center gap-3"><Sparkles className="text-purple-400 w-8 h-8" /> Add Semester</h2>
            <p className="text-slate-400 mt-3 text-lg font-light">Input your subjects, credits, and exact grade mappings securely.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-10">
            {error && <div className="bg-red-500/10 text-red-400 px-6 py-4 rounded-2xl text-sm mb-8 border border-red-500/20 font-medium">{error}</div>}

            <div className="mb-10 bg-slate-900/40 p-6 rounded-2xl border border-slate-700/50 w-full max-w-sm">
              <label className="block text-xs font-bold tracking-widest text-slate-400 uppercase mb-3">Target Semester Number</label>
              <input
                type="number" min="1" max="20"
                value={semesterNumber}
                onChange={(e) => setSemesterNumber(Number(e.target.value))}
                className="w-full bg-slate-800/80 border border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-lg shadow-inner"
              />
            </div>

            <div className="space-y-4 mb-10">
              <div className="grid grid-cols-12 gap-5 text-xs font-bold text-slate-500 uppercase tracking-widest px-4 hidden md:grid mb-2">
                <div className="col-span-4">Subject Name</div>
                <div className="col-span-2">Type</div>
                <div className="col-span-2 text-center">Credits</div>
                <div className="col-span-3 text-center">Final Grade</div>
                <div className="col-span-1"></div>
              </div>

              {subjects.map((sub, index) => (
                <div key={index} className="grid grid-cols-12 gap-5 items-center bg-slate-800/60 p-5 rounded-2xl border border-slate-700/50 shadow-sm transition-all hover:border-slate-600 group">
                  <div className="col-span-12 md:col-span-4">
                    <input
                      type="text" placeholder="e.g. Data Structures" required
                      value={sub.name} onChange={(e) => handleChange(index, 'name', e.target.value)}
                      className="w-full bg-slate-900/50 border border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium placeholder:text-slate-600"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-2">
                    <select
                      value={sub.type || 'theory'} onChange={(e) => handleChange(index, 'type', e.target.value)}
                      className="w-full bg-slate-900/50 border border-slate-600 text-blue-300 font-bold rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-inner"
                    >
                      <option value="theory">Theory</option>
                      <option value="practical">Practical</option>
                    </select>
                  </div>
                  <div className="col-span-6 md:col-span-2">
                    <input
                      type="number" step="0.5" min="0.5" required
                      value={sub.credits} onChange={(e) => handleChange(index, 'credits', e.target.value)}
                      className="w-full bg-slate-900/50 border border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-center"
                    />
                  </div>
                  <div className="col-span-6 md:col-span-3">
                    <select
                      value={sub.grade} onChange={(e) => handleChange(index, 'grade', e.target.value)}
                      className="w-full bg-slate-900/50 border border-indigo-600/50 text-indigo-300 font-black rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none text-center shadow-inner"
                    >
                      {sub.type === 'practical' ? (
                        <>
                          <option value="A+">A+ (&ge;45)</option>
                          <option value="A">A (40-44)</option>
                          <option value="B">B (35-39)</option>
                          <option value="C">C (30-34)</option>
                          <option value="D">D (25-29)</option>
                          <option value="E">E (20-24)</option>
                          <option value="F">F (&lt;20)</option>
                        </>
                      ) : (
                        <>
                          <option value="A+">A+ (10)</option>
                          <option value="A">A (9)</option>
                          <option value="B">B (8)</option>
                          <option value="C">C (7)</option>
                          <option value="D">D (6)</option>
                          <option value="E">E (5)</option>
                          <option value="F">F (0)</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="col-span-12 md:col-span-1 flex justify-end">
                    <button type="button" onClick={() => handleRemoveSubject(index)} className="p-3 text-slate-500 hover:text-white bg-slate-900/50 hover:bg-red-500 border border-slate-700/50 hover:border-red-500 rounded-xl transition-all h-full shadow-sm">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-6 border-t border-slate-700/50">
              <button type="button" onClick={handleAddSubject} className="w-full sm:w-auto px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 border border-slate-600 shadow-md">
                <Plus className="w-6 h-6 text-blue-400" /> Add Subject
              </button>

              <button type="submit" className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl font-black transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] flex items-center justify-center gap-3 text-lg">
                <Save className="w-6 h-6" /> Save Semester
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
