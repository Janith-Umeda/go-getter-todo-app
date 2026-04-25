import React, { useState } from 'react';
import { 
  Plus, 
  Share2, 
  ArrowRight, 
  MoreVertical,
  CheckCircle2,
  Clock,
  Trash2,
  AlertTriangle,
  Zap,
  X,
  Search,
  ArrowDownWideNarrow,
  Check,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TaskProject } from '../types';
import { Link } from 'react-router-dom';

type SortOption = 'newest' | 'alphabetical' | 'progress-desc' | 'progress-asc';

interface DashboardProps {
  projects: TaskProject[];
  onCreateProject: (title: string) => void;
  onOpenShare: (project: TaskProject) => void;
  onDeleteProject: (projectId: string) => void;
}

export default function Dashboard({ projects, onCreateProject, onOpenShare, onDeleteProject }: DashboardProps) {
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [projectToDelete, setProjectToDelete] = useState<TaskProject | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectTitle.trim()) return;
    onCreateProject(newProjectTitle.trim());
    setNewProjectTitle('');
  };

  const calculateProgress = (project: TaskProject) => {
    if (project.tasks.length === 0) return 0;
    const completedCount = project.tasks.filter(t => t.completed).length;
    return Math.round((completedCount / project.tasks.length) * 100);
  };

  const filteredAndSortedProjects = projects
    .filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt - a.createdAt;
      if (sortBy === 'alphabetical') return a.title.localeCompare(b.title);
      if (sortBy === 'progress-desc') return calculateProgress(b) - calculateProgress(a);
      if (sortBy === 'progress-asc') return calculateProgress(a) - calculateProgress(b);
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pb-12 z-10 relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Header Section */}
        <div className="md:col-span-12 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Commander's Headquarters</p>
            <h2 className="text-5xl font-heading font-extrabold tracking-tighter">Strategic Ops.</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="relative flex-1 max-w-md w-full">
            <input
              placeholder="Deploy a new mission set..."
              value={newProjectTitle}
              onChange={(e) => setNewProjectTitle(e.target.value)}
              className="w-full bg-white border-2 border-foreground px-6 py-4 pr-16 rounded-2xl font-bold placeholder:text-muted-foreground focus:outline-none focus:shadow-[4px_4px_0px_0px_var(--color-accent)] transition-all shadow-pop"
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bg-accent text-white border-2 border-foreground p-3 rounded-xl shadow-pop active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
            >
              <Plus size={20} strokeWidth={3} />
            </button>
          </form>
        </div>

        {/* Filters and Search Bar */}
        <div className="md:col-span-12 flex flex-col sm:flex-row gap-4 mb-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input 
              type="text"
              placeholder="Search active missions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-muted border-2 border-foreground/10 px-12 py-3 rounded-2xl font-bold focus:outline-none focus:border-foreground/40 focus:bg-white transition-all"
            />
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-3 bg-muted border-2 border-foreground/10 px-4 py-3 rounded-2xl font-bold hover:bg-white hover:border-foreground/40 transition-all min-w-[220px] justify-between group"
            >
              <div className="flex items-center gap-3">
                <ArrowDownWideNarrow size={20} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                <span>
                  {sortBy === 'newest' && 'Newest First'}
                  {sortBy === 'alphabetical' && 'By Name (A-Z)'}
                  {sortBy === 'progress-desc' && 'Progress (High-Low)'}
                  {sortBy === 'progress-asc' && 'Progress (Low-High)'}
                </span>
              </div>
              <motion.div
                animate={{ rotate: isSortOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={18} strokeWidth={3} />
              </motion.div>
            </button>

            <AnimatePresence>
              {isSortOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-30" 
                    onClick={() => setIsSortOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-3 w-[260px] bg-white border-4 border-foreground rounded-[2rem] shadow-pop z-40 overflow-hidden"
                  >
                    <div className="p-2 space-y-1">
                      {(['newest', 'alphabetical', 'progress-desc', 'progress-asc'] as SortOption[]).map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setSortBy(option);
                            setIsSortOpen(false);
                          }}
                          className={`w-full text-left px-5 py-3 rounded-xl font-bold flex items-center justify-between transition-all ${
                            sortBy === option 
                              ? 'bg-accent text-white italic' 
                              : 'hover:bg-muted text-foreground'
                          }`}
                        >
                          <span className="uppercase tracking-tight text-sm">
                            {option === 'newest' && 'Newest First'}
                            {option === 'alphabetical' && 'By Name (A-Z)'}
                            {option === 'progress-desc' && 'Progress (High-Low)'}
                            {option === 'progress-asc' && 'Progress (Low-High)'}
                          </span>
                          {sortBy === option && <Check size={16} strokeWidth={4} />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Project Grid */}
        <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredAndSortedProjects.map((project) => {
              const progress = calculateProgress(project);
              const totalCount = project.tasks.length;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="bg-white border-4 border-foreground rounded-[2.5rem] p-8 shadow-pop-lg flex flex-col relative group overflow-hidden"
                >
                  {/* Decorative corner */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-tertiary border-4 border-foreground rotate-45 z-0"></div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-secondary/20 border-2 border-foreground rounded-2xl">
                        <CheckCircle2 size={24} strokeWidth={3} className="text-secondary" />
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => onOpenShare(project)}
                          className="p-3 hover:bg-muted border-2 border-transparent hover:border-foreground rounded-2xl transition-all text-muted-foreground hover:text-foreground"
                          title="Share Mission"
                        >
                          <Share2 size={20} strokeWidth={3} />
                        </button>
                        <button 
                          onClick={() => setProjectToDelete(project)}
                          className="p-3 hover:bg-secondary/10 border-2 border-transparent hover:border-secondary rounded-2xl transition-all text-muted-foreground hover:text-secondary"
                          title="Retire Mission"
                        >
                          <Trash2 size={20} strokeWidth={3} />
                        </button>
                      </div>
                    </div>

                    <h3 
                      className="text-2xl font-black mb-2 tracking-tight line-clamp-2 leading-none italic"
                      title={project.title}
                    >
                      {project.title}
                    </h3>

                    {progress === 100 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 bg-quaternary text-white text-[10px] font-black uppercase tracking-widest rounded-full border-2 border-foreground shadow-[2px_2px_0px_0px_#1E293B]"
                      >
                        <Zap size={10} fill="white" /> Mission Complete
                      </motion.div>
                    )}

                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                          <Clock size={10} /> Progress
                        </span>
                        <span className="text-sm font-black">{progress}%</span>
                      </div>
                      
                      <div className="h-4 bg-muted border-2 border-foreground rounded-full overflow-hidden mb-6">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          className="h-full bg-quaternary border-r-2 border-foreground"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-2xl font-black leading-none">{totalCount.toString().padStart(2, '0')}</span>
                          <span className="text-[8px] font-bold uppercase tracking-tighter text-muted-foreground">Missions</span>
                        </div>
                        
                        <Link 
                          to={`/project/${project.id}`}
                          className="bg-accent text-white p-4 border-2 border-foreground rounded-2xl shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center gap-2"
                        >
                          <span className="text-xs font-black uppercase tracking-widest pl-2">Enter</span>
                          <ArrowRight size={20} strokeWidth={3} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredAndSortedProjects.length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-center opacity-40">
              <div className="w-24 h-24 border-4 border-dashed border-foreground rounded-full flex items-center justify-center mb-6">
                <Search size={48} strokeWidth={1} />
              </div>
              <p className="text-xl font-black uppercase italic">
                {searchQuery ? 'No matching missions.' : 'No missions deployed.'}
              </p>
              <p className="text-sm font-bold">
                {searchQuery ? 'Try adjusting your search query.' : 'Start by creating your first mission set above!'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {projectToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProjectToDelete(null)}
              className="absolute inset-0 bg-foreground/60 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white border-4 border-foreground rounded-[2.5rem] shadow-[10px_10px_0px_0px_#1E293B] overflow-hidden"
            >
              <div className="bg-secondary p-6 border-b-4 border-foreground flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 border-2 border-foreground rounded-xl">
                    <AlertTriangle className="text-secondary" strokeWidth={3} />
                  </div>
                  <h2 className="text-2xl font-heading font-black text-white italic tracking-tighter uppercase leading-none">Security Alert</h2>
                </div>
                <button 
                  onClick={() => setProjectToDelete(null)}
                  className="bg-white p-2 border-2 border-foreground rounded-xl hover:bg-muted transition-all"
                >
                  <X strokeWidth={3} />
                </button>
              </div>

              <div className="p-8 text-center">
                <p className="text-sm font-black uppercase text-muted-foreground tracking-widest mb-2">Confirm Termination</p>
                <h3 className="text-2xl font-black mb-6 italic uppercase leading-tight">
                  Retire "<span className="text-secondary">{projectToDelete.title}</span>" forever?
                </h3>
                
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => {
                      onDeleteProject(projectToDelete.id);
                      setProjectToDelete(null);
                    }}
                    className="w-full py-4 bg-secondary text-white border-2 border-foreground rounded-2xl font-black uppercase tracking-widest shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                  >
                    Confirm Deletion
                  </button>
                  <button 
                    onClick={() => setProjectToDelete(null)}
                    className="w-full py-4 bg-white border-2 border-foreground rounded-2xl font-black uppercase tracking-widest shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                  >
                    Abort Mission
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
