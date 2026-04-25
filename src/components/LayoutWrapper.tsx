'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { useProjects } from '@/context/ProjectContext';
import ShareModal from '@/components/ShareModal';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const {
    sharingProject,
    setSharingProject,
    handleUpdatePermissions
  } = useProjects();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-background text-foreground font-sans">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1E293B 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-tertiary rounded-full opacity-20 blur-2xl"></div>
      <div className="absolute bottom-20 -right-10 w-48 h-48 bg-secondary rotate-12 rounded-[40px] opacity-20 blur-2xl"></div>

      {/* Shared Header */}
      <header className="flex items-center justify-between px-6 md:px-12 py-8 z-20 relative">
        <Link href="/" className="flex items-center gap-3 group transition-transform hover:scale-105">
          <div className="w-12 h-12 bg-accent border-2 border-foreground rounded-xl flex items-center justify-center shadow-pop">
            <Check size={24} strokeWidth={3} className="text-white" />
          </div>
          <h1 className="text-4xl font-heading font-extrabold tracking-tighter italic">GoGetter.</h1>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-xs font-black uppercase tracking-[0.2em] hover:text-accent transition-colors hidden sm:block">Command Base</Link>
          <Link href="/login" className="text-xs font-black uppercase tracking-[0.2em] hover:text-secondary transition-colors">Login</Link>
          <Link href="/signup" className="hidden md:flex bg-foreground text-white px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-pop-sm hover:bg-accent transition-all">Sign Up</Link>
          <div className="w-10 h-10 bg-quaternary border-2 border-foreground rounded-full shadow-[2px_2px_0px_0px_#1E293B]"></div>
        </div>
      </header>

      <main>
        {children}
      </main>

      <AnimatePresence>
        {sharingProject && (
          <ShareModal
            project={sharingProject}
            onClose={() => setSharingProject(null)}
            onUpdatePermissions={handleUpdatePermissions}
          />
        )}
      </AnimatePresence>

      {/* Floating Shape Confetti */}
      <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-tertiary rounded-full border-2 border-foreground z-0 pointer-events-none opacity-40"></div>
      <div className="absolute bottom-1/4 left-1/3 w-6 h-6 bg-accent rotate-45 border-2 border-foreground z-0 pointer-events-none opacity-40"></div>
      <div className="absolute top-1/3 left-10 w-0 h-0 border-l-[10px] border-l-transparent border-b-[18px] border-b-secondary border-r-[10px] border-r-transparent rotate-12 z-0 pointer-events-none opacity-40"></div>
    </div>
  );
}
