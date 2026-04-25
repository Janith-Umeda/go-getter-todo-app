import React from 'react';
import { 
  X, 
  Share2, 
  Eye, 
  CheckSquare, 
  Edit3, 
  Globe,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TaskProject, ProjectPermissions } from '../types';

interface ShareModalProps {
  project: TaskProject | null;
  onClose: () => void;
  onUpdatePermissions: (projectId: string, permissions: ProjectPermissions) => void;
}

export default function ShareModal({ project, onClose, onUpdatePermissions }: ShareModalProps) {
  const [copied, setCopied] = React.useState(false);

  if (!project) return null;

  const copyLink = () => {
    const url = `${window.location.origin}/project/${project.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggle = (key: keyof ProjectPermissions) => {
    const newPermissions = {
      ...project.permissions,
      [key]: !project.permissions[key]
    };
    onUpdatePermissions(project.id, newPermissions);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-foreground/60 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 40 }}
        className="relative w-full max-w-lg bg-white border-4 border-foreground rounded-[3rem] shadow-[12px_12px_0px_0px_#1E293B] overflow-hidden"
      >
        <div className="bg-accent p-8 border-b-4 border-foreground flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 border-2 border-foreground rounded-xl">
              <Share2 className="text-accent" strokeWidth={3} />
            </div>
            <h2 className="text-3xl font-heading font-black text-white italic tracking-tighter uppercase leading-none">Share Ops</h2>
          </div>
          <button 
            onClick={onClose}
            className="bg-white p-2 border-2 border-foreground rounded-xl hover:bg-secondary/20 transition-all font-black"
          >
            <X strokeWidth={3} />
          </button>
        </div>

        <div className="p-10 space-y-8">
          {/* Public Toggle */}
          <div className="flex items-center justify-between p-6 bg-muted/30 border-2 border-foreground rounded-3xl">
            <div className="flex items-center gap-4">
              <Globe className="text-accent" />
              <div>
                <p className="font-black uppercase text-xs tracking-widest">Public Access</p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Anyone with the link can access</p>
              </div>
            </div>
            <button 
              onClick={() => handleToggle('isPublic')}
              className={`w-14 h-8 rounded-full border-2 border-foreground p-1 transition-colors ${project.permissions.isPublic ? 'bg-quaternary' : 'bg-white'}`}
            >
              <motion.div 
                animate={{ x: project.permissions.isPublic ? 24 : 0 }}
                className="w-5 h-5 bg-foreground rounded-full"
              />
            </button>
          </div>

          <div className={`space-y-4 transition-opacity ${project.permissions.isPublic ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground px-2">Permissions Configuration</p>
            
            {/* Permission Options */}
            {[
              { id: 'allowView', label: 'View Only', icon: Eye, description: 'Read-only access to progress' },
              { id: 'allowMarkDone', label: 'Field Operations', icon: CheckSquare, description: 'Can check/uncheck tasks' },
              { id: 'allowEdit', label: 'Command Access', icon: Edit3, description: 'Full add/edit/delete control' },
            ].map((opt) => {
              const active = project.permissions[opt.id as keyof ProjectPermissions];
              return (
                <button
                  key={opt.id}
                  onClick={() => handleToggle(opt.id as keyof ProjectPermissions)}
                  className={`w-full flex items-center gap-4 p-4 border-2 border-foreground rounded-2xl transition-all shadow-[4px_4px_0px_0px_#1E293B] hover:translate-x-[-2px] hover:translate-y-[-2px] ${active ? 'bg-white' : 'bg-muted/10 grayscale opacity-60'}`}
                >
                  <div className={`p-3 border-2 border-foreground rounded-xl ${active ? 'bg-tertiary' : 'bg-white'}`}>
                    <opt.icon size={20} strokeWidth={3} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-black uppercase text-xs tracking-tight">{opt.label}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase">{opt.description}</p>
                  </div>
                  {active && <Check size={20} strokeWidth={4} className="text-quaternary" />}
                </button>
              );
            })}
          </div>

          {/* Copy Link Section */}
          <div className="pt-4">
            <button 
              onClick={copyLink}
              className={`w-full py-5 border-2 border-foreground rounded-3xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all ${copied ? 'bg-quaternary text-white' : 'bg-white shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px]'}`}
            >
              {copied ? (
                <>MISSION LINK COPIED! <Check size={20} strokeWidth={4} /></>
              ) : (
                <>COPY MISSION LINK <Copy size={20} strokeWidth={3} /></>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
