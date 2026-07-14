import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Bell, Globe, Zap, CheckCircle2 } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Navigation Bar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-display font-bold text-base sm:text-lg text-slate-900 tracking-tight leading-none block">MyDomainGuard</span>
                {/* 👇 ෆෝන් එකේදී 'Smart Management' හැංගෙනවා */}
                <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 leading-none hidden sm:block mt-0.5">Smart Management</span>
              </div>
            </div>

            {/* Auth & Navigation Buttons */}
            {/* 👇 ෆෝන් එකේදී gap එක අඩු වෙනවා */}
            <div className="flex items-center gap-3 sm:gap-4">
              <Link to="/pricing" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors hidden sm:block">
                Pricing
              </Link>
              {/* 👇 ෆෝන් එකේදී අකුරු පොඩි වෙනවා */}
              <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
                Sign In
              </Link>
              {/* 👇 ෆෝන් එකේදී බොත්තම පොඩි වෙනවා */}
              <Link to="/register" className="inline-flex items-center justify-center px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 hover:shadow-sm active:translate-y-[0.5px] transition-all">
                Get Started Free
              </Link>
            </div>

          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
            The Ultimate Tool for Web Freelancers
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-slate-900 tracking-tight leading-tight mb-6">
            Never Let a Client's <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">Domain Expire</span> Again.
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Automate your tracking, get early alerts, and manage all your clients' domains and hosting contracts in one beautiful dashboard.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/20 active:translate-y-[0.5px] transition-all">
              Start Tracking Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all">
              View Dashboard
            </Link>
          </div>

        </div>

        {/* Features Grid */}
        <div className="mt-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Centralized Tracking</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Keep all your clients' domain URLs, hosting providers, and expiry dates organized in one single, easy-to-use dashboard.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
              <Bell className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Alerts</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Visual indicators instantly show you which domains are safe, which are upcoming, and which need urgent attention.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Automated Workflows</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Coming soon: Get automated Email and WhatsApp reminders sent directly to you or your clients before contracts expire.
            </p>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            <span className="font-display font-bold text-slate-900">MyDomainGuard</span>
          </div>
          
          <div className="flex gap-6 text-sm font-medium text-slate-500">
            <Link to="/terms" className="hover:text-indigo-600 transition-colors">Terms & Conditions</Link>
            <Link to="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link>
          </div>

          <p className="text-sm text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} MyDomainGuard. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Home;