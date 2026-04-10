import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, Terminal, Download, Code, BookOpen, ExternalLink, Monitor, Layout, Cpu, ChevronRight, Command, Activity, Layers, Copy, Check, Sun, Moon } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("Linux");
  const [activeInsight, setActiveInsight] = useState("Temporal");
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('darkMode');
        if (saved !== null) return saved === 'true';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
    } catch (e) {
      console.error("LocalStorage access failed", e);
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('darkMode', isDark.toString());
    } catch (e) {
      // Ignore storage errors
    }
    console.log("Dark mode active:", isDark, "Classes:", root.className);
  }, [isDark]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const installInstructions = {
    Linux: {
      title: "Linux Installation",
      desc: "Install via your package manager or use the universal installer.",
      steps: [
        { label: "Debian/Ubuntu", cmd: "sudo apt install git-quick-stats" },
        { label: "Arch Linux", cmd: "yay -S git-quick-stats" },
        { label: "Universal", cmd: "bash <(curl -s https://git-quick-stats.sh/install)" }
      ]
    },
    macOS: {
      title: "macOS Installation",
      desc: "The easiest way to install on macOS is via Homebrew.",
      steps: [
        { label: "Homebrew", cmd: "brew install git-quick-stats" },
        { label: "Manual", cmd: "bash <(curl -s https://git-quick-stats.sh/install)" }
      ]
    },
    Windows: {
      title: "Windows Installation",
      desc: "Recommended to use via WSL (Windows Subsystem for Linux).",
      steps: [
        { label: "WSL/Cygwin", cmd: "bash <(curl -s https://git-quick-stats.sh/install)" },
        { label: "Git Bash", cmd: "git clone https://github.com/git-quick-stats/git-quick-stats.git" }
      ]
    },
    Docker: {
      title: "Docker Installation",
      desc: "Run git-quick-stats without installing any local dependencies.",
      steps: [
        { label: "Pull Image", cmd: "docker pull arzzen/git-quick-stats" },
        { label: "Run", cmd: "docker run --rm -it -v $(pwd):/git arzzen/git-quick-stats" }
      ]
    }
  };
  const features = [
    {
      title: "Multiplatform",
      description: "Native support for Windows, Linux, and macOS. Docker image available for containerized environments.",
      icon: <Monitor className="w-5 h-5" />,
      tag: "OS_COMPAT"
    },
    {
      title: "Contribution Analysis",
      description: "Deep dive into repository contributors with detailed commit frequency and impact metrics. Identify key contributors and their influence on the codebase.",
      icon: <Activity className="w-5 h-5" />,
      tag: "METRICS"
    },
    {
      title: "Reviewer Discovery",
      description: "Find the best people to contact to review code. Identify experts based on historical contributions to specific files or modules.",
      icon: <Code className="w-5 h-5" />,
      tag: "WORKFLOW"
    },
    {
      title: "Git Changelogs",
      description: "Generate clean, scannable changelogs directly from your commit history with custom filters.",
      icon: <BookOpen className="w-5 h-5" />,
      tag: "DOCS"
    },
    {
      title: "Zero Dependencies",
      description: "Runs on any system with a standard Bash shell. No complex runtime requirements. Just clone and run.",
      icon: <Terminal className="w-5 h-5" />,
      tag: "RUNTIME"
    },
    {
      title: "MIT Licensed",
      description: "Free and open source. Built by developers, for developers. Contributions welcome. Check out the repository to get involved.",
      icon: <Github className="w-5 h-5" />,
      tag: "OSS"
    },
  ];

  const commands = [
    { cmd: "-T, --detailed-git-stats", desc: "Give a detailed list of git stats" },
    { cmd: "-R, --git-stats-by-branch", desc: "See detailed list of git stats by branch" },
    { cmd: "-c, --changelogs", desc: "See changelogs" },
    { cmd: "-L, --changelogs-by-author", desc: "See changelogs by author" },
    { cmd: "-S, --my-daily-stats", desc: "See your current daily stats" },
    { cmd: "-V, --csv-output-by-branch", desc: "Output daily stats by branch in CSV format" },
    { cmd: "-j, --json-output", desc: "Export stats in JSON format" },
    { cmd: "-b, --branch-tree", desc: "Show an ASCII graph of branch history" },
    { cmd: "-D, --branches-by-date", desc: "Show branches by date" },
    { cmd: "-C, --contributors", desc: "See a list of everyone who contributed" },
    { cmd: "-n, --new-contributors", desc: "List who made first contribution since a date" },
    { cmd: "-a, --commits-per-author", desc: "Displays a list of commits per author" },
    { cmd: "-d, --commits-per-day", desc: "Displays a list of commits per day" },
    { cmd: "-m, --commits-by-month", desc: "Displays a list of commits per month" },
    { cmd: "-Y, --commits-by-year", desc: "Displays a list of commits per year" },
    { cmd: "-w, --commits-by-weekday", desc: "Displays a list of commits per weekday" },
    { cmd: "-W, --commits-by-author-by-weekday", desc: "Displays a list of commits per weekday by author" },
    { cmd: "-o, --commits-by-hour", desc: "Displays a list of commits per hour" },
    { cmd: "-A, --commits-by-author-by-hour", desc: "Displays a list of commits per hour by author" },
    { cmd: "-z, --commits-by-timezone", desc: "Displays a list of commits per timezone" },
    { cmd: "-Z, --commits-by-author-by-timezone", desc: "Displays a list of commits per timezone by author" },
    { cmd: "-k, --commits-calendar-by-author", desc: "Heatmap of commits per day/month for an author" },
    { cmd: "-H, --commits-heatmap", desc: "Heatmap of commits per day/month for the last month" },
    { cmd: "-r, --suggest-reviewers", desc: "Show the best people to contact to review code" },
    { cmd: "-h, -?, --help", desc: "Display help text" }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-black dark:text-white font-sans selection:bg-gold selection:text-white transition-colors duration-300">
      {/* Navigation Rail */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-sm border-b border-black/5 dark:border-white/5" aria-label="Main Navigation">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-black dark:bg-white flex items-center justify-center rounded-sm" aria-hidden="true">
                <Terminal className="text-white dark:text-black w-5 h-5" />
              </div>
              <span className="font-mono font-bold text-sm tracking-tighter uppercase">Git-Quick-Stats</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="tech-label hover:text-gold dark:hover:text-gold transition-colors focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4">01_Features</a>
              <a href="#getting-started" className="tech-label hover:text-gold dark:hover:text-gold transition-colors focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4">02_Setup</a>
              <a href="#extensions" className="tech-label hover:text-gold dark:hover:text-gold transition-colors focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4">03_Extensions</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-sm transition-colors text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a 
              href="https://github.com/git-quick-stats/git-quick-stats" 
              target="_blank" 
              rel="noopener noreferrer"
              className="tech-label flex items-center gap-2 hover:text-gold dark:hover:text-gold focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
              aria-label="View Git-Quick-Stats on GitHub, version 2.9.0"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              v2.9.0
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative border-b border-black/5 dark:border-white/5 overflow-hidden">
          <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 min-h-[80vh]">
            <div className="p-12 md:p-24 flex flex-col justify-center border-r border-black/5 dark:border-white/5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="tech-label mb-6 flex items-center gap-2">
                  <Activity className="w-3 h-3 text-gold" />
                  System_Status: Operational
                </div>
                <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8">
                  Git <br />
                  <span className="text-gold">Quick</span> <br />
                  Stats
                </h1>
                <p className="text-lg text-black/60 dark:text-white/60 max-w-md mb-12 font-medium leading-relaxed">
                  A high-performance command-line tool for extracting deep insights from any Git repository. 
                  Simple, efficient, and developer-first.
                </p>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  <a 
                    href="#getting-started"
                    className="bg-black dark:bg-white text-white dark:text-black px-10 py-4 rounded-sm font-mono text-sm uppercase tracking-widest hover:bg-gold dark:hover:bg-gold dark:hover:text-white transition-colors flex items-center gap-3 group"
                  >
                    Get Started
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="p-6 bg-slate-50 dark:bg-zinc-900 border border-black/5 dark:border-white/5 rounded-sm flex items-start gap-4 group cursor-pointer hover:border-gold transition-colors focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-4"
                  onClick={() => window.open('https://marketplace.visualstudio.com/items?itemName=git-quick-stats.git-vscode-stats', '_blank')}
                  onKeyDown={(e) => e.key === 'Enter' && window.open('https://marketplace.visualstudio.com/items?itemName=git-quick-stats.git-vscode-stats', '_blank')}
                  role="button"
                  tabIndex={0}
                  aria-label="View VS Code Integration Extension on GitHub"
                >
                  <div className="w-10 h-10 bg-white dark:bg-zinc-800 border border-black/5 dark:border-white/5 flex items-center justify-center rounded-sm text-gold group-hover:bg-gold group-hover:text-white transition-colors" aria-hidden="true">
                    <Monitor className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="tech-label text-gold mb-1">Extension_Available</div>
                    <h4 className="text-sm font-bold mb-1">VS Code Integration</h4>
                    <p className="text-xs text-black/40 dark:text-white/40 leading-relaxed">
                      Access repository metrics directly from your editor. Native sidebar integration for seamless workflow.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="bg-slate-50 dark:bg-zinc-900/50 relative flex items-center justify-center p-12 overflow-hidden">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative z-10 w-full max-w-xl flex flex-col gap-12"
              >
                <div className="space-y-3">
                  <div className="tech-label">CLI_Interface</div>
                  <img 
                    src="https://github-production-user-asset-6210df.s3.amazonaws.com/6382002/576462635-ce6f6d84-0f95-4866-922b-d98c93c21c7a.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAVCODYLSA53PQK4ZA%2F20260410%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260410T091802Z&X-Amz-Expires=300&X-Amz-Signature=ceb0550bf67e6453b1bef04d1f8fa5009a4dbc9897e269dd49ed4ceb7c1a1e4e&X-Amz-SignedHeaders=host" 
                    alt="Terminal Interface"
                    className="w-full  object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100 shadow-2xl rounded-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-3">
                  <div className="tech-label text-gold">VS_Code_Extension</div>
                  <img 
                    src="https://github.com/user-attachments/assets/0b93b49f-307d-48d5-84dc-d14136715a54" 
                    alt="VS Code Extension"
                    className="w-full aspect-[16/10] object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100 shadow-2xl rounded-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
              {/* Background Grid Pattern */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                style={{ backgroundImage: 'radial-gradient(circle, black 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
              />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="border-b border-black/5 dark:border-white/5">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid md:grid-cols-3">
              {features.map((feature, idx) => (
                <div key={idx} className="p-12 border-r border-b border-black/5 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-zinc-900 transition-colors group">
                  <div className="tech-label mb-8 text-gold flex items-center justify-between">
                    <span>{feature.tag}</span>
                    <span className="opacity-20 group-hover:opacity-100 transition-opacity">0{idx + 1}</span>
                  </div>
                  <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black flex items-center justify-center rounded-sm mb-6 group-hover:bg-gold dark:group-hover:bg-gold dark:group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-black/50 dark:text-white/50 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Extensions Section */}
        <section id="extensions" className="border-b border-black/5 bg-black text-white py-24">
          <div className="max-w-[1400px] mx-auto px-12">
            <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
              <div>
                <div className="tech-label text-gold mb-4">Module_Expansion</div>
                <h2 className="text-4xl md:text-6xl font-black">Extensions</h2>
              </div>
              <p className="text-white/40 max-w-sm text-sm font-mono">
                Integrate git-quick-stats into your existing development environment or preferred language runtime.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10 mb-16">
              <a 
                href="https://marketplace.visualstudio.com/items?itemName=git-quick-stats.git-vscode-stats"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black p-12 hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center justify-between mb-8">
                  <Monitor className="text-gold w-8 h-8" />
                  <ExternalLink className="w-4 h-4 opacity-20 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-2xl font-bold mb-4">VS Code Extension</h3>
                <p className="text-white/40 text-sm mb-8">Native integration for Visual Studio Code. Access stats directly from your sidebar.</p>
                <span className="font-mono text-xs text-gold uppercase tracking-widest">View_Repository</span>
              </a>

              <a 
                href="https://github.com/git-quick-stats/git-py-stats"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black p-12 hover:bg-white/5 transition-colors group"
              >
                <div className="flex items-center justify-between mb-8">
                  <Cpu className="text-gold w-8 h-8" />
                  <ExternalLink className="w-4 h-4 opacity-20 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Python Implementation</h3>
                <p className="text-white/40 text-sm mb-8">A robust Python-based alternative for data scientists and automation engineers.</p>
                <span className="font-mono text-xs text-gold uppercase tracking-widest">View_Repository</span>
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="tech-label text-gold">Fig_03: VS_Code_Sidebar_Integration</div>
                <div className="bg-white/5 p-4 rounded-sm border border-white/10">
                  <img 
                    src="https://github.com/user-attachments/assets/0b93b49f-307d-48d5-84dc-d14136715a54" 
                    alt="VS Code Extension Main View"
                    className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-6">
                <div className="tech-label text-gold">Fig_04: VS_Code_Interactive_Charts</div>
                <div className="bg-white/5 p-4 rounded-sm border border-white/10">
                  <img 
                    src="https://github.com/user-attachments/assets/d0f9d148-6f4b-44f5-a50b-16496519a75e" 
                    alt="VS Code Extension Chart View"
                    className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Getting Started / Setup */}
        <section id="getting-started" className="py-24 border-b border-black/5 dark:border-white/5">
          <div className="max-w-[1400px] mx-auto px-12">
            <div className="grid md:grid-cols-12 gap-16">
              <div className="md:col-span-4">
                <div className="sticky top-24">
                  <div className="tech-label text-gold mb-4">Environment_Setup</div>
                  <h2 className="text-4xl font-black mb-8">Installation</h2>
                  <p className="text-black/50 dark:text-white/50 text-sm mb-12">
                    Choose your platform to view specific installation instructions. 
                    Git-quick-stats is designed to be portable and lightweight.
                  </p>
                  <div className="space-y-2" role="tablist" aria-label="Installation Platforms">
                    {Object.keys(installInstructions).map((os) => (
                      <button 
                        key={os}
                        onClick={() => setActiveTab(os)}
                        role="tab"
                        aria-selected={activeTab === os}
                        aria-controls={`panel-${os}`}
                        id={`tab-${os}`}
                        className={`w-full flex items-center justify-between p-4 border transition-all group focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-[-2px] ${
                          activeTab === os 
                            ? "border-gold bg-slate-50 dark:bg-zinc-900 text-gold" 
                            : "border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 text-black/60 dark:text-white/60"
                        }`}
                      >
                        <span className="font-mono text-sm uppercase tracking-wider">{os}</span>
                        <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === os ? "rotate-90 text-gold" : "opacity-20 group-hover:opacity-100"}`} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-8">
                <div className="space-y-16">
                  <div>
                    <div className="tech-label mb-6">Quick_Install</div>
                    <div className="bg-slate-50 dark:bg-zinc-900 p-8 rounded-sm font-mono text-sm border border-black/5 dark:border-white/5 relative group flex items-center justify-between">
                      <div className="absolute top-4 right-4 text-[10px] text-black/20 dark:text-white/20">BASH_SCRIPT</div>
                      <code className="text-gold bg-transparent border-none p-0">
                        bash &lt;(curl -s https://git-quick-stats.sh/install)
                      </code>
                      <button 
                        onClick={() => copyToClipboard("bash <(curl -s https://git-quick-stats.sh/install)")}
                        className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-sm transition-colors text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white focus-visible:outline-2 focus-visible:outline-gold"
                        title="Copy to clipboard"
                        aria-label={copied ? "Copied to clipboard" : "Copy installation command to clipboard"}
                      >
                        {copied ? <Check className="w-4 h-4 text-green-600" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      id={`panel-${activeTab}`}
                      role="tabpanel"
                      aria-labelledby={`tab-${activeTab}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="tech-label mb-6">{activeTab}_Instructions</div>
                      <div className="bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 p-8 rounded-sm">
                        <h3 className="text-xl font-bold mb-2">{(installInstructions as any)[activeTab].title}</h3>
                        <p className="text-black/50 dark:text-white/50 text-sm mb-8">{(installInstructions as any)[activeTab].desc}</p>
                        
                        <div className="space-y-6">
                          {(installInstructions as any)[activeTab].steps.map((step: any, idx: number) => (
                            <div key={idx}>
                              <div className="text-[10px] font-mono uppercase tracking-widest text-black/30 dark:text-white/30 mb-2">{step.label}</div>
                              <div className="flex items-center justify-between bg-slate-50 dark:bg-zinc-950 p-4 rounded-sm font-mono text-xs border border-black/5 dark:border-white/5 group">
                                <code className="text-black/70 dark:text-white/70 bg-transparent border-none p-0">{step.cmd}</code>
                                <button 
                                  onClick={() => copyToClipboard(step.cmd)}
                                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-sm transition-all focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-gold"
                                  aria-label={`Copy ${step.label} command`}
                                >
                                  <Copy className="w-3 h-3 text-black/40 dark:text-white/40" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div>
                    <div className="tech-label mb-6">Command_Reference</div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {commands.map((cmd, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/5 font-mono text-[11px]">
                          <span className="text-gold font-bold">{cmd.cmd.split(',')[0]}</span>
                          <span className="text-black/40 dark:text-white/40">{cmd.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Documentation / Insights */}
        <section className="py-24 bg-slate-50 dark:bg-zinc-900/50">
          <div className="max-w-[1400px] mx-auto px-12">
            <div className="flex items-center justify-between mb-16">
              <div>
                <div className="tech-label text-gold mb-4">Data_Visualization</div>
                <h2 className="text-4xl font-black">Visual Insights</h2>
              </div>
              <div className="flex gap-2" role="tablist" aria-label="Insight Categories">
                {["Temporal", "Hourly"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveInsight(tab)}
                    role="tab"
                    aria-selected={activeInsight === tab}
                    aria-controls={`insight-panel-${tab}`}
                    id={`insight-tab-${tab}`}
                    className={`px-6 py-2 font-mono text-xs uppercase tracking-widest border transition-all focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2 ${
                      activeInsight === tab
                        ? "bg-black dark:bg-white text-white dark:text-black border-black dark:border-white"
                        : "bg-white dark:bg-zinc-900 text-black/40 dark:text-white/40 border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-w-4xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeInsight}
                  id={`insight-panel-${activeInsight}`}
                  role="tabpanel"
                  aria-labelledby={`insight-tab-${activeInsight}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="bg-white dark:bg-zinc-900 p-4 rounded-sm shadow-2xl border border-black/5 dark:border-white/5">
                    {activeInsight === "Temporal" ? (
                      <img 
                        src="https://user-images.githubusercontent.com/8818630/154823677-e34ca867-ae61-4755-bf89-c877f809c591.png" 
                        alt="Commits by Weekday"
                        className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <img 
                        src="https://user-images.githubusercontent.com/8818630/154823679-bdadc26c-c644-4a01-b625-85e330f85d41.png" 
                        alt="Commits by Hour"
                        className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="tech-label text-gold">
                      {activeInsight === "Temporal" ? "Fig_01: Temporal_Distribution_Analysis" : "Fig_02: Hourly_Peak_Performance_Metrics"}
                    </div>
                    <p className="text-xs text-black/40 dark:text-white/40 font-mono max-w-sm text-right">
                      {activeInsight === "Temporal" 
                        ? "Analyze commit frequency across the week to identify peak development days." 
                        : "Detailed breakdown of hourly activity to optimize team synchronization."}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-950 border-t border-black/5 dark:border-white/5 py-16">
        <div className="max-w-[1400px] mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-black dark:bg-white flex items-center justify-center rounded-sm">
              <Terminal className="text-white dark:text-black w-4 h-4" />
            </div>
            <span className="font-mono font-bold text-xs tracking-tighter uppercase">Git-Quick-Stats</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="https://github.com/git-quick-stats/git-quick-stats" className="tech-label hover:text-gold dark:hover:text-gold transition-colors">Source_Code</a>
            <a href="#" className="tech-label hover:text-gold dark:hover:text-gold transition-colors">License_MIT</a>
            <span className="tech-label opacity-20">© 2017-2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
