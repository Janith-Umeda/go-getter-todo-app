import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Trash2, 
  Check, 
  X, 
  Edit3, 
  Sparkle, 
  Circle, 
  Square, 
  Triangle,
  ArrowLeft,
  CornerDownRight,
  ListPlus,
  AlertTriangle,
  Calendar,
  Clock,
  Zap,
  GripVertical,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  defaultDropAnimationSideEffects
} from '@dnd-kit/core';
import {
  restrictToVerticalAxis,
  restrictToWindowEdges,
} from '@dnd-kit/modifiers';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskProject, Todo, SubTask, ProjectPermissions } from '../types';
import { Link } from 'react-router-dom';

interface ProjectDetailProps {
  project: TaskProject;
  userPermissions: ProjectPermissions;
  onUpdateTasks: (projectId: string, tasks: Todo[]) => void;
  onDeleteProject?: (projectId: string) => void;
}

type FilterType = 'all' | 'active' | 'completed';

function TodoItemStatic({ todo }: { todo: Todo, canEdit: boolean, canMarkDone: boolean, activeSubTaskInput: string | null }) {
  return (
    <div
      className={`flex items-start md:items-center gap-3 md:gap-4 p-4 md:p-5 border-2 border-foreground rounded-2xl ${
        todo.completed 
          ? 'bg-white opacity-60' 
          : (!todo.completed && todo.dueDate && todo.dueDate < Date.now())
            ? 'bg-secondary/5 border-secondary shadow-[4px_4px_0px_0px_#E11D48]'
            : todo.priority === 'urgent'
              ? 'bg-secondary/10 border-secondary shadow-[4px_4px_0px_0px_#E11D48]'
              : 'bg-muted/30 shadow-pop'
      }`}
    >
      <div className="p-1 text-foreground transition-colors">
        <GripVertical size={18} />
      </div>

      <div className={`w-7 h-7 flex-shrink-0 border-2 border-foreground rounded-lg flex items-center justify-center mt-1 md:mt-0 ${todo.completed ? 'bg-quaternary' : 'bg-white'}`}>
        {todo.completed && <Check size={14} strokeWidth={4} className="text-white" />}
      </div>
      
      <div className="flex-1 break-words overflow-hidden min-w-0">
        <h4 className={`font-bold transition-all text-sm md:text-lg ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
          {todo.text}
        </h4>
        <div className="flex flex-wrap items-center gap-3 mt-1">
          {todo.priority === 'urgent' && !todo.completed && (
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-secondary text-white rounded-full border border-foreground/20 text-[9px] font-black uppercase">
              <Zap size={10} fill="currentColor" /> URGENT OPS
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SortableTodoItemProps {
  key?: string;
  todo: Todo;
  isDraggingActive: boolean;
  canEdit: boolean;
  canMarkDone: boolean;
  editingId: string | null;
  editValue: string;
  setEditValue: (val: string) => void;
  saveEdit: () => void;
  startEdit: (todo: Todo) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  activeSubTaskInput: string | null;
  setActiveSubTaskInput: (id: string | null) => void;
  subTaskInputs: Record<string, string>;
  setSubTaskInputs: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  addSubTask: (todoId: string) => void;
  toggleSubTask: (todoId: string, subTaskId: string) => void;
  deleteSubTask: (todoId: string, subTaskId: string) => void;
}

function SortableTodoItem({ 
  todo, isDraggingActive, canEdit, canMarkDone, editingId, editValue, setEditValue, 
  saveEdit, startEdit, toggleTodo, deleteTodo, activeSubTaskInput, 
  setActiveSubTaskInput, subTaskInputs, setSubTaskInputs, 
  addSubTask, toggleSubTask, deleteSubTask 
}: SortableTodoItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={`relative group/sortable ${isDraggingActive ? 'z-30' : 'z-0'}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`flex items-start md:items-center gap-3 md:gap-4 p-4 md:p-5 border-2 border-foreground rounded-2xl ${
          todo.completed 
            ? 'bg-white opacity-60' 
            : (!todo.completed && todo.dueDate && todo.dueDate < Date.now())
              ? 'bg-secondary/5 border-secondary shadow-[4px_4px_0px_0px_#E11D48]'
              : todo.priority === 'urgent'
                ? 'bg-secondary/10 border-secondary shadow-[4px_4px_0px_0px_#E11D48] animate-pulse'
                : 'bg-muted/30 shadow-pop'
        }`}
      >
        <div 
          className="cursor-grab active:cursor-grabbing p-1 text-muted-foreground/30 hover:text-foreground transition-colors"
          {...attributes} 
          {...listeners}
        >
          <GripVertical size={18} />
        </div>

        {canMarkDone ? (
          <div 
            onClick={() => toggleTodo(todo.id)}
            className={`w-7 h-7 flex-shrink-0 border-2 border-foreground rounded-lg cursor-pointer flex items-center justify-center transition-colors mt-1 md:mt-0 ${todo.completed ? 'bg-quaternary' : 'bg-white'}`}
          >
            {todo.completed && <Check size={14} strokeWidth={4} className="text-white" />}
          </div>
        ) : (
          <div className={`w-7 h-7 flex-shrink-0 border-2 border-foreground rounded-lg flex items-center justify-center mt-1 md:mt-0 ${todo.completed ? 'bg-quaternary' : 'bg-muted/20'}`}>
            {todo.completed && <Check size={14} strokeWidth={4} className="text-white" />}
          </div>
        )}
        
        <div className="flex-1 break-words overflow-hidden min-w-0">
          {editingId === todo.id ? (
            <textarea
              autoFocus
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={saveEdit}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  saveEdit();
                }
              }}
              className="w-full bg-transparent border-none focus:outline-none font-bold resize-none overflow-hidden text-base md:text-lg"
            />
          ) : (
            <h4 className={`font-bold transition-all text-sm md:text-lg ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
              {todo.text}
            </h4>
          )}

          <div className="flex flex-wrap items-center gap-3 mt-1">
            {todo.priority === 'urgent' && !todo.completed && (
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-secondary text-white rounded-full border border-foreground/20 text-[9px] font-black uppercase animate-pulse">
                <Zap size={10} fill="currentColor" /> URGENT OPS
              </div>
            )}
            {todo.dueDate && (
              <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-foreground/20 text-[9px] font-black uppercase tracking-tighter ${
                !todo.completed && todo.dueDate < Date.now() 
                  ? 'bg-secondary text-white shadow-[2px_2px_0px_0px_black] animate-pulse' 
                  : !todo.completed && todo.dueDate < Date.now() + 86400000 
                    ? 'bg-tertiary text-foreground shadow-[2px_2px_0px_0px_black]'
                    : !todo.completed && todo.dueDate < Date.now() + 259200000
                      ? 'bg-accent text-white shadow-[2px_2px_0px_0px_black]'
                      : 'bg-muted text-muted-foreground'
              }`}>
                {!todo.completed && todo.dueDate < Date.now() ? (
                  <AlertTriangle size={10} strokeWidth={4} className="animate-bounce" />
                ) : !todo.completed && todo.dueDate < Date.now() + 86400000 ? (
                  <Zap size={10} fill="currentColor" />
                ) : (
                  <Clock size={10} strokeWidth={3} />
                )}
                {new Date(todo.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                {!todo.completed && todo.dueDate < Date.now() && ' • OVERDUE'}
                {!todo.completed && todo.dueDate >= Date.now() && todo.dueDate < Date.now() + 86400000 && ' • DUE SOON'}
              </div>
            )}
          </div>
          
          {todo.subTasks && todo.subTasks.length > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-muted border border-foreground/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.round((todo.subTasks.filter(st => st.completed).length / todo.subTasks.length) * 100)}%` }}
                  className="h-full bg-quaternary"
                />
              </div>
              <span className="text-[9px] md:text-[10px] font-black text-muted-foreground uppercase">
                {todo.subTasks.filter(st => st.completed).length}/{todo.subTasks.length}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col md:flex-row gap-1.5 md:gap-2">
           {canEdit && (
             <button 
              onClick={() => setActiveSubTaskInput(activeSubTaskInput === todo.id ? null : todo.id)}
              className={`p-1.5 md:p-2 border-2 border-foreground rounded-lg transition-all ${activeSubTaskInput === todo.id ? 'bg-accent text-white rotate-90' : 'bg-white hover:bg-quaternary/20'}`}
            >
              <ListPlus size={14} strokeWidth={2.5} />
            </button>
           )}
           
           {canEdit && (
             <button 
              onClick={() => editingId === todo.id ? saveEdit() : startEdit(todo)}
              className={`p-1.5 md:p-2 border-2 border-foreground rounded-lg transition-colors ${editingId === todo.id ? 'bg-quaternary font-bold' : 'bg-white hover:bg-tertiary/20'}`}
            >
              {editingId === todo.id ? <Check size={14} strokeWidth={2.5} /> : <Edit3 size={14} md:size={16} strokeWidth={2} />}
            </button>
           )}

           {canEdit && (
            <button 
               onClick={() => deleteTodo(todo.id)}
               className="p-1.5 md:p-2 border-2 border-foreground rounded-lg bg-white hover:bg-secondary/20 text-secondary transition-colors"
            >
               <Trash2 size={14} md:size={16} strokeWidth={2} />
            </button>
           )}
        </div>
      </motion.div>

      {(todo.subTasks?.length || activeSubTaskInput === todo.id) && (
        <motion.div layout className="ml-4 md:ml-8 mt-2 mb-4 flex flex-col gap-2">
           <div className="border-l-4 border-foreground/10 pl-3 md:pl-4 py-1 flex flex-col gap-2">
             {todo.subTasks?.map((st) => (
              <div 
                key={st.id}
                className={`flex items-center gap-2 md:gap-3 p-3 border-2 border-foreground rounded-xl shadow-[2px_2px_0px_0px_#1E293B] ${st.completed ? 'bg-white opacity-60' : 'bg-white'}`}
              >
                <div 
                  onClick={() => toggleSubTask(todo.id, st.id)}
                  className={`w-5 h-5 md:w-6 md:h-6 border-2 border-foreground rounded-md flex items-center justify-center cursor-pointer transition-colors ${st.completed ? 'bg-quaternary text-white' : 'bg-white'}`}
                >
                  {st.completed && <Check size={12} md:size={14} strokeWidth={4} />}
                </div>
                <span className={`flex-1 text-xs md:text-sm font-bold ${st.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                  {st.text}
                </span>
                {canEdit && (
                  <button onClick={() => deleteSubTask(todo.id, st.id)} className="p-1 text-muted-foreground hover:text-secondary">
                    <X size={12} md:size={14} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            ))}

            {activeSubTaskInput === todo.id && canEdit && (
              <div className="flex items-center gap-2 mt-2 bg-accent/5 p-2 md:p-3 rounded-2xl border-2 border-accent border-dashed">
                <CornerDownRight size={16} md:size={18} className="text-accent flex-shrink-0" strokeWidth={3} />
                <input
                  autoFocus
                  placeholder="Next step..."
                  value={subTaskInputs[todo.id] || ''}
                  onChange={(e) => setSubTaskInputs({ ...subTaskInputs, [todo.id]: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && addSubTask(todo.id)}
                  className="flex-1 bg-white border-2 border-accent px-3 md:px-4 py-2 md:py-3 rounded-xl text-xs md:text-sm font-bold focus:outline-none min-w-0"
                />
                <button onClick={() => addSubTask(todo.id)} className="p-2 md:p-3 bg-accent text-white rounded-xl shadow-pop flex-shrink-0">
                  <Plus size={16} md:size={18} strokeWidth={3} />
                </button>
              </div>
            )}
           </div>
        </motion.div>
      )}
    </div>
  );
}

export default function ProjectDetail({ project, userPermissions, onUpdateTasks, onDeleteProject }: ProjectDetailProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [subTaskInputs, setSubTaskInputs] = useState<Record<string, string>>({});
  const [activeSubTaskInput, setActiveSubTaskInput] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [dueDateInput, setDueDateInput] = useState<string>('');
  const [priorityInput, setPriorityInput] = useState<Todo['priority']>('medium');

  const canEdit = userPermissions.allowEdit;
  const canMarkDone = userPermissions.allowMarkDone || canEdit;

  const updateTasks = (newTasks: Todo[]) => {
    onUpdateTasks(project.id, newTasks);
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !canEdit) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
      completed: false,
      createdAt: Date.now(),
      category: 'work',
      priority: priorityInput,
      dueDate: dueDateInput ? new Date(dueDateInput).getTime() : null,
    };

    updateTasks([newTodo, ...project.tasks]);
    setInputValue('');
    setDueDateInput('');
    setPriorityInput('medium');
  };

  const toggleTodo = (id: string) => {
    if (!canMarkDone) return;
    updateTasks(project.tasks.map(t => {
      if (t.id === id) {
        const newCompleted = !t.completed;
        return { 
          ...t, 
          completed: newCompleted,
          subTasks: t.subTasks?.map(st => ({ ...st, completed: newCompleted }))
        };
      }
      return t;
    }));
  };

  const deleteTodo = (id: string) => {
    if (!canEdit) return;
    updateTasks(project.tasks.filter(t => t.id !== id));
  };

  const startEdit = (todo: Todo) => {
    if (!canEdit) return;
    setEditingId(todo.id);
    setEditValue(todo.text);
  };

  const saveEdit = () => {
    if (!editValue.trim() || !editingId || !canEdit) return;
    updateTasks(project.tasks.map(t => t.id === editingId ? { ...t, text: editValue.trim() } : t));
    setEditingId(null);
  };

  const addSubTask = (todoId: string) => {
    if (!canEdit) return;
    const text = subTaskInputs[todoId]?.trim();
    if (!text) return;

    const newSubTask: SubTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };

    updateTasks(project.tasks.map(t => {
      if (t.id === todoId) {
        return { ...t, subTasks: [...(t.subTasks || []), newSubTask] };
      }
      return t;
    }));
    
    setSubTaskInputs(prev => ({ ...prev, [todoId]: '' }));
    setActiveSubTaskInput(null);
  };

  const toggleSubTask = (todoId: string, subTaskId: string) => {
    if (!canMarkDone) return;
    updateTasks(project.tasks.map(t => {
      if (t.id === todoId && t.subTasks) {
        const newSubTasks = t.subTasks.map(st => 
          st.id === subTaskId ? { ...st, completed: !st.completed } : st
        );
        return { ...t, subTasks: newSubTasks };
      }
      return t;
    }));
  };

  const deleteSubTask = (todoId: string, subTaskId: string) => {
    if (!canEdit) return;
    updateTasks(project.tasks.map(t => {
      if (t.id === todoId && t.subTasks) {
        return { ...t, subTasks: t.subTasks.filter(st => st.id !== subTaskId) };
      }
      return t;
    }));
  };

  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (over && active.id !== over.id) {
      const oldIndex = project.tasks.findIndex((t) => t.id === active.id);
      const newIndex = project.tasks.findIndex((t) => t.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        updateTasks(arrayMove(project.tasks, oldIndex, newIndex));
      }
    }
  };

  const activeTodo = useMemo(() => 
    project.tasks.find(t => t.id === activeId), 
  [project.tasks, activeId]);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active': return project.tasks.filter(t => !t.completed);
      case 'completed': return project.tasks.filter(t => t.completed);
      default: return project.tasks;
    }
  }, [project.tasks, filter]);

  const stats = {
    total: project.tasks.length,
    active: project.tasks.filter(t => !t.completed).length,
    completed: project.tasks.filter(t => t.completed).length,
    percent: project.tasks.length > 0 ? Math.round((project.tasks.filter(t => t.completed).length / project.tasks.length) * 100) : 0
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 z-10 relative">
      {/* Sidebar/Stats */}
      <aside className="lg:col-span-4 flex flex-col gap-4 md:gap-6">
        <Link 
          to="/dashboard"
          className="flex items-center gap-2 font-black uppercase text-xs tracking-widest hover:text-accent transition-colors group mb-2"
        >
          <ArrowLeft size={16} strokeWidth={3} className="group-hover:-translate-x-1 transition-transform" /> Back to Base
        </Link>

        {/* Project Header Card */}
        <div className="bg-white border-2 border-foreground p-6 md:p-8 rounded-3xl shadow-pop relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 md:w-24 md:h-24 bg-tertiary border-l-2 border-b-2 border-foreground rounded-bl-[3rem] md:rounded-bl-[4rem]"></div>
          <h2 className="text-2xl md:text-3xl font-heading font-black tracking-tight leading-tight italic relative z-10 mb-4 pr-12">{project.title}</h2>
          
          <div className="flex items-center gap-4 mb-4">
             <div className="flex-1 h-3 bg-muted border-2 border-foreground rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${stats.percent}%` }}
                   className="h-full bg-accent"
                />
              </div>
              <span className="font-bold text-sm">{stats.percent}%</span>
          </div>
          <p className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase">{stats.completed} of {stats.total} goals met</p>
        </div>

        {/* Action Board */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-tertiary border-2 border-foreground p-4 rounded-xl shadow-pop text-center">
            <span className="block text-2xl font-extrabold mb-1">{stats.total.toString().padStart(2, '0')}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">Total</span>
          </div>
          <div className="bg-quaternary border-2 border-foreground p-4 rounded-xl shadow-pop text-center">
            <span className="block text-2xl font-extrabold mb-1">{stats.active.toString().padStart(2, '0')}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider">Active</span>
          </div>
        </div>

        {canEdit && onDeleteProject && (
          <button 
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full mt-auto p-4 border-2 border-foreground rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-secondary/10 hover:text-secondary transition-all"
          >
            <Trash2 size={16} /> Retire Mission Set
          </button>
        )}
      </aside>

      {/* Main Task Area */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        {canEdit && (
          <div className="flex flex-col gap-4">
            <form onSubmit={addTodo} className="relative group">
              <textarea
                placeholder="Deploy a new objective..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                rows={1}
                className="w-full bg-white border-2 border-foreground px-4 md:px-6 py-4 md:py-5 pr-[80px] md:pr-[140px] rounded-2xl md:rounded-3xl font-medium text-base md:text-lg placeholder:text-muted-foreground focus:outline-none focus:shadow-[4px_4px_0px_0px_var(--color-accent)] transition-all resize-none overflow-hidden min-h-[60px] md:min-h-[68px]"
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  target.style.height = target.scrollHeight + 'px';
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    addTodo(e as any);
                  }
                }}
              />
              <button 
                type="submit"
                className="absolute right-2 md:right-3 top-2 md:top-3 bg-accent text-white border-2 border-foreground px-4 md:px-6 py-2 rounded-xl md:rounded-2xl font-black shadow-pop active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all h-[40px] md:h-[44px] flex items-center justify-center gap-2"
              >
                <Plus size={20} strokeWidth={3} /> <span className="hidden md:inline">Add</span>
              </button>
            </form>
            
            <div className="flex flex-wrap items-center gap-2">
              <div className="bg-muted px-4 py-2 border-2 border-foreground rounded-xl flex items-center gap-2">
                <Calendar size={14} className="text-muted-foreground" />
                <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Due Date:</span>
                <input 
                  type="date"
                  value={dueDateInput}
                  onChange={(e) => setDueDateInput(e.target.value)}
                  className="bg-transparent text-[10px] font-black uppercase focus:outline-none"
                />
              </div>

              <div className="flex gap-1">
                {(['low', 'medium', 'high', 'urgent'] as Todo['priority'][]).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPriorityInput(p)}
                    className={`px-3 py-2 border-2 border-foreground rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      priorityInput === p 
                        ? p === 'urgent' ? 'bg-secondary text-white shadow-pop' : 'bg-foreground text-white shadow-pop' 
                        : 'bg-white hover:bg-muted'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 sticker-card flex flex-col min-h-[500px]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h3 className="text-xl font-black tracking-wider">Operations Log</h3>
            <div className="flex gap-2">
              {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
                <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1 text-xs font-bold border-2 rounded-full transition-all ${filter === f ? 'bg-muted border-foreground' : 'border-transparent text-muted-foreground hover:bg-muted/50'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <DndContext 
              sensors={sensors}
              collisionDetection={closestCenter}
              modifiers={[restrictToVerticalAxis]}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              <SortableContext 
                items={filteredTodos.map(t => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <AnimatePresence>
                  {filteredTodos.map((todo) => (
                    <SortableTodoItem 
                      key={todo.id}
                      todo={todo}
                      isDraggingActive={activeId === todo.id}
                      canEdit={canEdit}
                      canMarkDone={canMarkDone}
                      editingId={editingId}
                      editValue={editValue}
                      setEditValue={setEditValue}
                      saveEdit={saveEdit}
                      startEdit={startEdit}
                      toggleTodo={toggleTodo}
                      deleteTodo={deleteTodo}
                      activeSubTaskInput={activeSubTaskInput}
                      setActiveSubTaskInput={setActiveSubTaskInput}
                      subTaskInputs={subTaskInputs}
                      setSubTaskInputs={setSubTaskInputs}
                      addSubTask={addSubTask}
                      toggleSubTask={toggleSubTask}
                      deleteSubTask={deleteSubTask}
                    />
                  ))}
                </AnimatePresence>
              </SortableContext>

              <DragOverlay 
                adjustScale={false}
                dropAnimation={{
                  sideEffects: defaultDropAnimationSideEffects({
                    styles: {
                      active: {
                        opacity: '0.3',
                      },
                    },
                  }),
                }}
              >
                {activeId && activeTodo ? (
                  <div className="opacity-100 shadow-2xl w-full max-w-[calc(100vw-2rem)] md:max-w-none">
                    <TodoItemStatic 
                      todo={activeTodo}
                      canEdit={false}
                      canMarkDone={false}
                      activeSubTaskInput={null}
                    />
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>

            {filteredTodos.length === 0 && (
               <div className="flex flex-col items-center justify-center py-20 text-muted-foreground opacity-30">
                 <Sparkle size={48} />
                 <p className="font-black mt-4">Clear for launch</p>
               </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteConfirm(false)}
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
                  onClick={() => setShowDeleteConfirm(false)}
                  className="bg-white p-2 border-2 border-foreground rounded-xl hover:bg-muted transition-all"
                >
                  <X strokeWidth={3} />
                </button>
              </div>

              <div className="p-8 text-center">
                <p className="text-sm font-black uppercase text-muted-foreground tracking-widest mb-2">Confirm Termination</p>
                <h3 className="text-2xl font-black mb-6 italic uppercase leading-tight">
                  Retire "<span className="text-secondary">{project.title}</span>" forever?
                </h3>
                
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => {
                      if (onDeleteProject) onDeleteProject(project.id);
                      setShowDeleteConfirm(false);
                    }}
                    className="w-full py-4 bg-secondary text-white border-2 border-foreground rounded-2xl font-black uppercase tracking-widest shadow-pop hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                  >
                    Confirm Deletion
                  </button>
                  <button 
                    onClick={() => setShowDeleteConfirm(false)}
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
