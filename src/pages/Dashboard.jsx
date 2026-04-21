import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { PlusCircle, Trash2, BookOpen, Activity } from 'lucide-react';

export default function Dashboard() {
  const [semesters, setSemesters] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchSemesters();
  }, []);

  const fetchSemesters = async () => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('https://backend-cgpa1.onrender.com/api/semester/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSemesters(data);
    } catch (err) {
      console.error('Failed to fetch semesters');
    }
  };

  const deleteSemester = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://backend-cgpa1.onrender.com/api/semester/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSemesters(semesters.filter(s => s._id !== id));
    } catch (err) {
      console.error('Failed to delete');
    }
  };

  let totalPoints = 0;
  let totalCredits = 0;

  semesters.forEach(s => {
    let semCredits = 0;
    s.subjects.forEach(sub => {
      semCredits += Number(sub.credits);
    });
    totalCredits += semCredits;
    // Mathematically: Points earned in semester = SGPA * Semester Credits
    totalPoints += (s.sgpa * semCredits);
  });

  const currentCGPA = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';

  return (
    <div className="flex-1 bg-[#0B1120] text-slate-200 py-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="max-w-6xl mx-auto px-6 relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black text-white tracking-tight">Your Dashboard</h2>
            <p className="text-slate-400 mt-2 text-lg">Track and manage your academic performance.</p>
          </div>
          
          <div className="bg-slate-800/40 border border-slate-700/50 backdrop-blur-xl rounded-3xl p-6 shadow-2xl flex items-center gap-8 ring-1 ring-white/5">
            <div>
              <p className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">Overall CGPA</p>
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                {currentCGPA}
              </div>
            </div>
            <div className="h-16 w-px bg-slate-700/50"></div>
            <div>
              <p className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">Total Credits</p>
              <div className="text-3xl font-bold text-white tracking-tight">
                {totalCredits}
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 border-b border-slate-700/50 pb-4 gap-4">
          <h3 className="text-2xl font-bold text-white flex items-center gap-3"><Activity className="text-blue-400" /> Semesters Overview</h3>
          <Link to="/add-semester" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2">
            <PlusCircle className="w-5 h-5" /> <span>Add Semester</span>
          </Link>
        </div>

        {semesters.length === 0 ? (
          <div className="bg-slate-800/20 border border-dashed border-slate-700 rounded-[2.5rem] p-16 text-center backdrop-blur-sm mt-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-800 text-slate-400 mb-6 shadow-inner border border-slate-700/50">
              <BookOpen className="w-10 h-10" />
            </div>
            <p className="text-white font-bold text-2xl mb-2">No semesters added yet.</p>
            <p className="text-slate-400 text-lg max-w-md mx-auto">Click the Add Semester button above to start tracking your academic record.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {semesters.map(semester => (
              <div key={semester._id} className="bg-slate-800/40 backdrop-blur-md rounded-3xl border border-slate-700/50 p-6 shadow-xl hover:bg-slate-800/60 transition-all duration-300 relative group hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20">
                <div className="absolute top-6 right-6 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => deleteSemester(semester._id)} className="p-2.5 text-slate-400 hover:text-white bg-slate-900/80 hover:bg-red-500 rounded-xl transition-all shadow-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <h4 className="font-extrabold text-2xl text-white mb-2 flex items-center gap-2 drop-shadow-sm">
                  Semester {semester.semesterNumber}
                </h4>
                
                <div className="flex items-end gap-3 mb-6 bg-slate-900/50 p-4 rounded-2xl border border-slate-700/30 w-fit">
                  <div className="text-4xl font-black text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.3)]">{semester.sgpa.toFixed(2)}</div>
                  <div className="text-sm font-bold tracking-widest text-slate-500 mb-1">SGPA</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold tracking-widest text-slate-500 uppercase border-b border-slate-700/50 pb-3 mb-4">
                    <span>Subjects ({semester.subjects.length})</span>
                    <span>Grade</span>
                  </div>
                  
                  <ul className="text-sm space-y-3">
                    {semester.subjects.slice(0, 4).map((sub, i) => (
                      <li key={i} className="flex justify-between items-center group/item hover:bg-slate-700/30 -mx-3 px-3 py-2 rounded-xl transition-colors">
                        <div className="flex flex-col flex-1 min-w-0 pr-4">
                          <span className="truncate font-semibold text-slate-200 text-base">{sub.name}</span>
                          <span className="text-[10px] uppercase font-black text-blue-400 tracking-wider inline-flex gap-2 items-center mt-0.5">
                            <span className="bg-blue-500/10 px-1.5 py-0.5 rounded text-blue-300">{sub.type || 'theory'}</span>
                            <span className="text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">{sub.credits} cr</span>
                          </span>
                        </div>
                        <div className="flex flex-col items-end shrink-0">
                          <span className="font-black text-indigo-300 text-lg bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">{sub.grade}</span>
                        </div>
                      </li>
                    ))}
                    {semester.subjects.length > 4 && (
                      <li className="text-center pt-3 mt-4 border-t border-slate-700/30">
                        <span className="text-xs font-bold tracking-widest text-slate-400 uppercase bg-slate-900/80 hover:bg-slate-700 py-2 px-4 rounded-full transition-colors cursor-pointer border border-slate-700/50">
                          +{semester.subjects.length - 4} more
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
