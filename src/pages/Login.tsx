import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Check, Github, Mail, ArrowRight } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center p-6 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border-4 border-foreground rounded-[3rem] p-10 shadow-pop-lg relative z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex w-16 h-16 bg-accent border-4 border-foreground rounded-2xl items-center justify-center shadow-pop mb-6">
            <Check size={32} strokeWidth={4} className="text-white" />
          </div>
          <h2 className="text-4xl font-heading font-black italic uppercase tracking-tighter mb-2">Welcome Back</h2>
          <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Identify yourself, Commander</p>
        </div>

        <div className="space-y-4 mb-10">
          <button className="w-full flex items-center justify-center gap-3 bg-white border-4 border-foreground p-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_black] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">
            <Github size={20} strokeWidth={3} />
            Login with GitHub
          </button>
          <button className="w-full flex items-center justify-center gap-3 bg-white border-4 border-foreground p-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_black] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all">
            <Mail size={20} strokeWidth={3} />
            Login with Google
          </button>
        </div>

        <div className="relative mb-10">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t-2 border-foreground/10"></span>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-4 font-black text-muted-foreground tracking-widest">Or Secure Ops</span>
          </div>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2 ml-1">Command ID</label>
            <input 
              type="email" 
              placeholder="YOUR@COMMAND.COM"
              className="w-full bg-muted border-2 border-foreground p-4 rounded-xl font-bold focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_var(--color-accent)] transition-all uppercase placeholder:text-muted-foreground/50"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest mb-2 ml-1">Access Key</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-muted border-2 border-foreground p-4 rounded-xl font-bold focus:outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_var(--color-accent)] transition-all"
            />
          </div>
          <Link 
            to="/dashboard"
            className="w-full bg-foreground text-white border-4 border-foreground p-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-pop flex items-center justify-center gap-2 hover:bg-accent transition-colors"
          >
            Authenticate <ArrowRight size={18} strokeWidth={3} />
          </Link>
        </form>

        <div className="mt-8 text-center text-xs font-black uppercase tracking-widest">
          New reaching commander? <Link to="/signup" className="text-accent underline decoration-2 underline-offset-4">Secure a Base</Link>
        </div>
      </motion.div>

      {/* Background Shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] z-0"></div>
    </div>
  );
}
