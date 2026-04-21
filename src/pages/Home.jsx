import { Link } from 'react-router-dom';
import { Calculator, Activity, Target, Shield, Zap, BookOpen } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 bg-[#0B1120] flex flex-col relative overflow-x-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"></div>
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center z-10 text-center space-y-8 max-w-5xl mx-auto px-4 pt-32 pb-24">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 font-semibold text-sm mb-6 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
          <SparklesIcon className="w-4 h-4" /> V2.0 Now Live
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 tracking-tighter leading-tight pb-2 drop-shadow-sm">
          Track Your CGPA <br className="hidden md:block" /> with Precision.
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl leading-relaxed font-light mt-4">
          The ultimate academic dashboard designed to help you set goals, visualize your performance, and effortlessly maintain a record of every semester.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 justify-center pt-8 w-full sm:w-auto">
          <Link to="/register" className="px-10 py-5 w-full sm:w-auto rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold transition-all shadow-[0_0_30px_rgba(79,70,229,0.4)] hover:shadow-[0_0_50px_rgba(79,70,229,0.6)] flex items-center justify-center gap-3 text-lg hover:-translate-y-1">
            Start Tracking Free <Activity className="w-6 h-6" />
          </Link>
          <Link to="/login" className="px-10 py-5 w-full sm:w-auto rounded-full bg-slate-800/50 hover:bg-slate-700/80 text-white border border-slate-700 font-semibold backdrop-blur-md transition-all flex items-center justify-center gap-3 text-lg hover:-translate-y-1">
            Login to Account
          </Link>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 z-10 w-full border-t border-slate-800/50 bg-slate-900/20 backdrop-blur-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Designed for Students</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">Everything you need to master your academics, neatly packaged into one powerful application.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Calculator className="w-8 h-8 text-blue-400" />}
            title="Instant Calculations"
            desc="Algorithms map theory and practical subjects automatically for perfect point precision."
          />
          <FeatureCard 
            icon={<Target className="w-8 h-8 text-purple-400" />}
            title="Accurate Math"
            desc="True cumulative GPA maths mapping globally across your entire history instead of messy local averages."
          />
          <FeatureCard 
            icon={<Shield className="w-8 h-8 text-emerald-400" />}
            title="Secure Cloud"
            desc="Your semester blueprints are saved remotely and secured by industry standard JWT tokens."
          />
          <FeatureCard 
            icon={<Zap className="w-8 h-8 text-yellow-400" />}
            title="Lightning Fast"
            desc="Built on Vite + React. Realtime SPA updates natively calculate without page reloads."
          />
          <FeatureCard 
            icon={<Activity className="w-8 h-8 text-pink-400" />}
            title="Sleek Dashboard"
            desc="Dark mode tailored visuals offering aesthetic glassmorphic depth arrays."
          />
          <FeatureCard 
            icon={<BookOpen className="w-8 h-8 text-indigo-400" />}
            title="History Tracking"
            desc="Watch your growth chronologically arrayed inside a beautiful dashboard library."
          />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 text-center z-10 relative">
        <h2 className="text-4xl font-bold text-white mb-8">Ready to conquer your academics?</h2>
        <Link to="/register" className="inline-block px-12 py-5 rounded-full bg-white text-slate-900 hover:bg-slate-200 font-black text-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105">
          Join Now for Free
        </Link>
      </section>

    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-slate-800/40 border border-slate-700/50 backdrop-blur-md p-8 rounded-3xl hover:bg-slate-800/60 transition-all hover:border-slate-600 hover:-translate-y-2 group shadow-xl">
      <div className="w-16 h-16 rounded-2xl bg-slate-900/50 flex items-center justify-center mb-6 border border-slate-700/50 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}

function SparklesIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  );
}
