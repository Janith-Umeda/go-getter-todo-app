import React from 'react';
import { 
  ArrowRight, 
  Check, 
  Shield, 
  Target,
  Circle,
  Square,
  Triangle,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Home() {
  const features = [
    {
      icon: Target,
      title: "Mission Control",
      desc: "Deploy complex task sets with surgical precision and geometric clarity.",
      color: "bg-accent"
    },
    {
      icon: Shield,
      title: "Secure Sharing",
      desc: "Granular permissions for your strategic collaborations and team ops.",
      color: "bg-secondary"
    },
    {
      icon: Zap,
      title: "Instant Progress",
      desc: "Real-time tracking of objective completions and mission milestones.",
      color: "bg-tertiary"
    }
  ];

  const steps = [
    { number: "01", title: "Initialize", desc: "Define your mission objective and establish the primary goal." },
    { number: "02", title: "Strategize", desc: "Break down the mission into surgical sub-tasks for operational clarity." },
    { number: "03", title: "Execute", desc: "Track progress in real-time and achieve a 100% mission success rate." }
  ];

  const testimonials = [
    { quote: "The geometric precision of GoGetter transformed our team's workflow from chaotic to absolute clarity.", author: "Commander Sarah J.", role: "Ops Lead" },
    { quote: "Finally, a task manager that doesn't just manage tasks—it manages missions. Stunning UI.", author: "Marcus V.", role: "Strategist" }
  ];


  return (
    <div className="relative overflow-hidden bg-background">
      {/* Geometric Decorations */}
      <div className="absolute top-[10%] left-[5%] w-24 h-24 bg-accent opacity-10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-[60%] right-[10%] w-32 h-32 bg-secondary opacity-10 rounded-[40px] rotate-45 blur-3xl animate-bounce"></div>
      <div className="absolute bottom-[20%] left-[15%] w-40 h-40 bg-tertiary opacity-10 rounded-full blur-3xl animate-pulse"></div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 md:pt-24 md:pb-40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-accent/10 border-2 border-accent rounded-full mb-10 shadow-[4px_4px_0px_0px_var(--color-accent)]">
              <div className="w-2 h-2 bg-accent rounded-full animate-ping"></div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-accent">Operational Intelligence Ready</span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-heading font-black tracking-tighter leading-[0.85] uppercase italic mb-10">
              Build <br/>
              <span className="text-accent underline decoration-[12px] decoration-foreground underline-offset-8">Missions</span><br/>
              Not Lists
            </h1>
            
            <p className="text-xl md:text-2xl font-bold text-muted-foreground mb-12 max-w-xl leading-relaxed">
              GoGetter is a precision task engine built for high-performance commanders who demand absolute objective clarity and geometric order.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                to="/dashboard" 
                className="group relative inline-flex items-center justify-center bg-accent text-white border-4 border-foreground px-12 py-6 rounded-2xl font-black text-xl shadow-pop hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all"
              >
                DEPLOY OPS
                <ArrowRight size={24} strokeWidth={3} className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Link>
              <a 
                href="#protocols"
                className="px-12 py-6 bg-white border-4 border-foreground rounded-2xl font-black text-xl hover:bg-muted transition-all shadow-pop flex items-center justify-center gap-3 group"
              >
                PROTOCOL BRIEF
                <div className="w-6 h-6 border-2 border-foreground rounded-full flex items-center justify-center group-hover:bg-foreground group-hover:text-white transition-colors">
                  <ArrowRight size={14} className="rotate-45" />
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block lg:col-span-5"
          >
            {/* Visual Composition */}
            <div className="relative w-full aspect-square flex items-center justify-center">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-accent/10 blur-[100px] rounded-full"></div>
              
              {/* Central Main Object */}
              <div className="w-[400px] h-[400px] bg-white border-[8px] border-foreground rounded-[80px] shadow-[32px_32px_0px_0px_#1E293B] rotate-6 flex items-center justify-center group overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-4 bg-accent"></div>
                <div className="p-12 space-y-6 w-full">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-accent rounded-xl border-4 border-foreground shadow-[4px_4px_0px_0px_black]"></div>
                    <div className="h-6 flex-1 bg-muted border-2 border-foreground rounded-full"></div>
                  </div>
                  <div className="h-4 w-3/4 bg-foreground/10 border-2 border-foreground rounded-full"></div>
                  <div className="h-4 w-1/2 bg-secondary/20 border-2 border-foreground rounded-full"></div>
                  <div className="h-4 w-5/6 bg-tertiary/20 border-2 border-foreground rounded-full"></div>
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="h-20 bg-quaternary/10 border-4 border-foreground rounded-2xl"></div>
                    <div className="h-20 bg-accent/10 border-4 border-foreground rounded-2xl"></div>
                  </div>
                </div>
              </div>
              
              {/* Floating Geometric Elements */}
              <motion.div 
                animate={{ y: [0, -30, 0], rotate: [12, -12, 12] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 right-0 w-40 h-40 bg-secondary border-4 border-foreground rounded-full shadow-pop flex items-center justify-center z-20"
              >
                <div className="text-center">
                  <div className="text-4xl font-black text-white italic">001</div>
                  <div className="text-[10px] font-black text-white/80 uppercase">Primary objective</div>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 40, 0], rotate: [-15, 15, -15] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 w-32 h-32 bg-quaternary border-4 border-foreground rotate-[25deg] shadow-pop flex items-center justify-center z-20"
              >
                <Zap size={48} strokeWidth={4} className="text-white" fill="currentColor" />
              </motion.div>

              <motion.div 
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -left-20 w-24 h-24 bg-accent border-4 border-foreground rounded-full shadow-pop flex items-center justify-center z-10"
              >
                <Check size={40} strokeWidth={5} className="text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="protocols" className="py-24 border-t-4 border-foreground bg-white relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-accent mb-2">Protocol Guide</p>
              <h2 className="text-5xl font-heading font-black italic tracking-tighter uppercase mb-8">How It <span className="text-secondary">Works</span></h2>
              <div className="space-y-12">
                {steps.map((s, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <span className="text-4xl font-heading font-black text-muted-foreground/30">{s.number}</span>
                    <div>
                      <h4 className="text-xl font-black uppercase mb-1">{s.title}</h4>
                      <p className="text-muted-foreground font-bold">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-muted border-4 border-foreground rounded-[3rem] p-12 shadow-pop-lg aspect-square flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-64 h-64 border-8 border-foreground border-dashed rounded-full flex items-center justify-center"
                >
                  <div className="w-12 h-12 bg-accent border-4 border-foreground rounded-lg"></div>
                </motion.div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                   <div className="w-48 h-48 bg-white/50 backdrop-blur-sm border-4 border-foreground rounded-3xl flex items-center justify-center shadow-pop">
                      <Zap size={64} strokeWidth={3} className="text-accent" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-foreground text-white py-24 relative overflow-hidden">
        {/* Pattern Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-heading font-black italic tracking-tighter uppercase mb-6">Tactical Capabilities</h2>
            <p className="text-lg text-white/60 font-bold uppercase tracking-widest">Engineered for the absolute elite</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 border-2 border-white/20 p-10 rounded-[3rem] backdrop-blur-sm group hover:border-white/40 transition-colors"
              >
                <div className={`w-16 h-16 ${f.color} border-2 border-white rounded-2xl flex items-center justify-center mb-8 shadow-[6px_6px_0px_0px_white] transition-transform group-hover:rotate-12`}>
                  <f.icon size={32} className="text-white" strokeWidth={3} />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tight">{f.title}</h3>
                <p className="text-white/60 font-medium leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white border-b-4 border-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
             <p className="text-xs font-black uppercase tracking-widest text-secondary mb-2">Command Intel</p>
             <h2 className="text-5xl font-heading font-black italic tracking-tighter uppercase">Operator Feedback</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-muted p-12 border-4 border-foreground rounded-[4rem] shadow-pop relative group">
                <div className="absolute -top-4 -left-4 bg-white border-2 border-foreground p-3 rounded-2xl">
                  <Sparkle size={24} className="text-accent" />
                </div>
                <p className="text-2xl font-bold mb-8 italic">"{t.quote}"</p>
                <div>
                  <p className="font-black uppercase text-sm tracking-widest">{t.author}</p>
                  <p className="text-xs font-bold text-muted-foreground uppercase">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Command Section */}
      <section className="py-24 bg-tertiary relative overflow-hidden group">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-black uppercase tracking-widest text-white mb-2">Cognitive Architecture</p>
              <h2 className="text-5xl md:text-7xl font-heading font-black italic tracking-tighter uppercase text-white mb-8">Visual <br />Command</h2>
              <p className="text-xl text-white/80 font-bold mb-10 leading-relaxed">
                GoGetter utilizes high-contrast geometric archetypes to trigger rapid task identification. Our "Shape-Shift" logic ensures your brain processes objectives before it even reads them.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 border-2 border-white/20 p-6 rounded-2xl">
                  <div className="text-4xl font-heading font-black text-white mb-2">40%</div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Faster Focus Recovery</p>
                </div>
                <div className="bg-white/10 border-2 border-white/20 p-6 rounded-2xl">
                  <div className="text-4xl font-heading font-black text-white mb-2">2.5X</div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Clarity on Complex Goals</p>
                </div>
              </div>
            </motion.div>

            <div className="relative aspect-square flex items-center justify-center">
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-[20px] border-white/5 rounded-full"
              ></motion.div>
              <div className="relative z-10 w-64 h-64 bg-white border-8 border-foreground rounded-[40px] shadow-[20px_20px_0px_0px_rgba(0,0,0,0.5)] flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 p-8">
                  <div className="w-12 h-12 bg-accent rounded-full border-4 border-foreground"></div>
                  <div className="w-12 h-12 bg-secondary rounded-lg border-4 border-foreground"></div>
                  <div className="w-12 h-12 bg-quaternary rotate-45 border-4 border-foreground"></div>
                  <div className="w-12 h-12 bg-tertiary rounded-tl-[30px] border-4 border-foreground"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 py-32 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
        <h2 className="text-5xl md:text-7xl font-heading font-black italic uppercase tracking-tighter mb-10 relative z-10">Ready to <span className="text-quaternary">Execute?</span></h2>
        <Link 
          to="/dashboard" 
          className="relative z-10 inline-flex items-center bg-foreground text-white border-4 border-foreground px-16 py-6 rounded-[2.5rem] font-black text-2xl shadow-pop hover:bg-white hover:text-foreground transition-all"
        >
          START NOW
          <Check size={32} strokeWidth={4} className="ml-4" />
        </Link>
      </section>


      {/* Footer Branding */}
      <footer className="max-w-7xl mx-auto px-6 py-24 border-t-4 border-foreground relative z-10 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-accent border-2 border-foreground rounded-xl flex items-center justify-center shadow-pop group-hover:rotate-12 transition-transform">
                <Check size={20} strokeWidth={3} className="text-white" />
              </div>
              <h2 className="text-2xl font-heading font-bold italic uppercase tracking-tighter">GoGetter.</h2>
            </Link>
            <p className="text-sm font-bold text-muted-foreground leading-relaxed">
              Precision task management for high-performance teams and individual commanders.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest mb-6">Tactical</h4>
            <ul className="space-y-3 font-bold text-sm">
              <li><Link to="/dashboard" className="hover:text-accent transition-colors">Commander Base</Link></li>
              <li><button className="hover:text-secondary transition-colors">Mission Logs</button></li>
              <li><button className="hover:text-tertiary transition-colors">Team Ops</button></li>
              <li><button className="hover:text-quaternary transition-colors">Strategic API</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest mb-6">Intelligence</h4>
            <ul className="space-y-3 font-bold text-sm">
              <li><button className="hover:text-accent transition-colors">Field Manual</button></li>
              <li><button className="hover:text-secondary transition-colors">Security Protocol</button></li>
              <li><button className="hover:text-tertiary transition-colors">HQ Support</button></li>
              <li><button className="hover:text-quaternary transition-colors">System Status</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest mb-6">Direct Intel</h4>
            <p className="text-[10px] font-black uppercase text-muted-foreground mb-4">Subscribe for mission updates</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="EMAIL@OPS.COM" 
                className="flex-1 bg-muted border-2 border-foreground px-4 py-2 rounded-xl text-[10px] font-black placeholder:text-muted-foreground focus:outline-none focus:bg-white transition-all"
              />
              <button 
                type="button"
                className="bg-foreground text-white px-4 py-2 rounded-xl font-black text-[10px] shadow-pop hover:bg-accent transition-all"
              >
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t-2 border-foreground/10">
          <p className="text-xs font-black uppercase text-muted-foreground tracking-widest">© 2024 Geometric Ops. All rights reserved.</p>
          <div className="flex gap-6">
            <div className="w-8 h-8 bg-foreground rounded-full border-2 border-foreground shadow-[2px_2px_0px_0px_white,4px_4px_0px_0px_black] hover:translate-y-[-2px] transition-transform cursor-pointer"></div>
            <div className="w-8 h-8 bg-accent rounded-full border-2 border-foreground shadow-[2px_2px_0px_0px_white,4px_4px_0px_0px_black] hover:translate-y-[-2px] transition-transform cursor-pointer"></div>
            <div className="w-8 h-8 bg-secondary rounded-full border-2 border-foreground shadow-[2px_2px_0px_0px_white,4px_4px_0px_0px_black] hover:translate-y-[-2px] transition-transform cursor-pointer"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Sparkle({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}
