import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Check, Github, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Signup() {
  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center p-6 relative">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-white border-4 border-foreground rounded-[4rem] p-12 shadow-pop-lg relative z-10"
      >
        <div className="text-center mb-12">
          <div className="inline-flex w-20 h-20 bg-secondary border-4 border-foreground rounded-[2rem] items-center justify-center shadow-pop mb-8 rotate-3">
             <ShieldCheck size={40} strokeWidth={3} className="text-white" />
          </div>
          <h2 className="text-5xl font-heading font-black italic uppercase tracking-tighter mb-3">Enlist Now</h2>
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Deploy your first mission in seconds</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <button className="flex items-center justify-center gap-3 bg-white border-4 border-foreground p-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_black] transition-all">
            <Github size={18} strokeWidth={3} />
            via GitHub
          </button>
          <button className="flex items-center justify-center gap-3 bg-white border-4 border-foreground p-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_black] transition-all">
            <Mail size={18} strokeWidth={3} />
            via Google
          </button>
        </div>

        <div className="relative mb-10">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t-2 border-foreground/10"></span>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-6 font-black text-muted-foreground tracking-widest uppercase text-[10px]">Strategic Enrollment</span>
          </div>
        </div>

        <form className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10" onSubmit={(e) => e.preventDefault()}>
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2 ml-1 text-accent">Full Tactical Name</label>
            <input 
              type="text" 
              placeholder="COMMANDER NAME"
              className="w-full bg-muted border-2 border-foreground p-4 rounded-xl font-bold focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_var(--color-accent)] transition-all uppercase"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2 ml-1">Mission Email</label>
            <input 
              type="email" 
              placeholder="YOUR@COMMAND.COM"
              className="w-full bg-muted border-2 border-foreground p-4 rounded-xl font-bold focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_var(--color-accent)] transition-all uppercase"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2 ml-1">Command Passcode</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-muted border-2 border-foreground p-4 rounded-xl font-bold focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_var(--color-accent)] transition-all"
            />
          </div>
          
          <Link 
            to="/dashboard"
            className="sm:col-span-2 bg-secondary text-white border-4 border-foreground p-5 rounded-3xl font-black uppercase tracking-widest text-lg shadow-pop flex items-center justify-center gap-3 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_black] transition-all"
          >
            INITIALIZE BASE <ArrowRight size={24} strokeWidth={4} />
          </Link>
        </form>

        <div className="text-center text-xs font-black uppercase tracking-widest">
          Already commissioned? <Link to="/login" className="text-secondary underline decoration-2 underline-offset-4">Report for Duty</Link>
        </div>
      </motion.div>
      
      {/* Decorative Dots */}
      <div className="absolute inset-0 bg-[radial-gradient(#1E293B_2px,transparent_2px)] bg-[size:40px_40px] opacity-5 pointer-events-none"></div>
    </div>
  );
}
