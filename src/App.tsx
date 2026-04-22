import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Layers, 
  Terminal, 
  Activity, 
  Database, 
  Cpu, 
  ShieldCheck, 
  Globe,
  Plus,
  RefreshCw
} from 'lucide-react';

export default function App() {
  const [logs, setLogs] = useState([
    { time: '14:22:01.402', level: 'INFO', svc: 'gateway-svc', msg: 'Routing request to /api/employees' },
    { time: '14:22:01.445', level: 'DEBUG', svc: 'emp-svc', msg: 'JpaRepository: Fetching by ID: 412' },
    { time: '14:22:03.112', level: 'WARN', svc: 'auth-svc', msg: 'JWT expiration approaching for user: admin' },
    { time: '14:22:05.801', level: 'INFO', svc: 'discovery', msg: 'Service instance registered: payroll-svc' },
    { time: '14:22:10.003', level: 'INFO', svc: 'config-svc', msg: 'Refreshing context for client: [emp-svc]' },
  ]);

  const [employees] = useState([
    { id: 'EMP-0412', name: 'Marcus Aurelius', dept: 'Strategy & Ops', status: 'ACTIVE' },
    { id: 'EMP-0415', name: 'Hedy Lamarr', dept: 'Engineering', status: 'ACTIVE' },
    { id: 'EMP-0501', name: 'Nikola Tesla', dept: 'R&D Labs', status: 'ACTIVE' },
    { id: 'EMP-0512', name: 'Ada Lovelace', dept: 'Architecture', status: 'ON LEAVE' },
  ]);

  return (
    <div className="bg-[#0B0C10] text-[#C5C6C7] font-sans h-screen w-full flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-[#1F2833]">
        <div className="flex items-baseline gap-4">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-black tracking-tighter text-[#66FCF1] uppercase"
          >
            Lumina
          </motion.h1>
          <span className="text-[10px] font-mono bg-[#1F2833] px-2 py-1 rounded text-[#45A29E] tracking-wider">
            MICROSERVICES CLUSTER v2.4
          </span>
        </div>
        <div className="hidden md:flex gap-6 text-[10px] font-bold tracking-widest uppercase">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#45A29E] animate-pulse"></span> 
            Gateway: Online
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#45A29E] animate-pulse"></span> 
            Eureka: Active
          </div>
          <div className="flex items-center gap-2 text-[#66FCF1]">JDK 21 / Spring Boot 3.2</div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-0 overflow-hidden">
        {/* Sidebar Nav */}
        <nav className="col-span-2 border-r border-[#1F2833] bg-[#0F1115] p-6 overflow-y-auto">
          <div className="space-y-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#45A29E] mb-6">Core Systems</p>
              <ul className="space-y-4 text-sm font-bold">
                <li className="text-[#66FCF1] flex items-center gap-3 cursor-pointer group">
                  <Activity size={16} /> 
                  <span className="group-hover:translate-x-1 transition-transform">Dashboard</span>
                </li>
                <li className="hover:text-[#66FCF1] flex items-center gap-3 cursor-pointer opacity-50 hover:opacity-100 transition-all group">
                  <Users size={16} /> 
                  <span className="group-hover:translate-x-1 transition-transform">Employees</span>
                </li>
                <li className="hover:text-[#66FCF1] flex items-center gap-3 cursor-pointer opacity-50 hover:opacity-100 transition-all group">
                  <Layers size={16} /> 
                  <span className="group-hover:translate-x-1 transition-transform">Departments</span>
                </li>
                <li className="hover:text-[#66FCF1] flex items-center gap-3 cursor-pointer opacity-50 hover:opacity-100 transition-all group">
                  <ShieldCheck size={16} /> 
                  <span className="group-hover:translate-x-1 transition-transform">Auth Audit</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#45A29E] mb-6">Infrastructure</p>
              <ul className="space-y-4 text-sm font-bold">
                <li className="hover:text-[#66FCF1] flex items-center gap-3 cursor-pointer opacity-50 hover:opacity-100 transition-all group">
                  <Database size={16} /> 
                  <span className="group-hover:translate-x-1 transition-transform">Config Server</span>
                </li>
                <li className="hover:text-[#66FCF1] flex items-center gap-3 cursor-pointer opacity-50 hover:opacity-100 transition-all group">
                  <Globe size={16} /> 
                  <span className="group-hover:translate-x-1 transition-transform">API Gateway</span>
                </li>
                <li className="hover:text-[#66FCF1] flex items-center gap-3 cursor-pointer opacity-50 hover:opacity-100 transition-all group">
                  <Plus size={16} /> 
                  <span className="group-hover:translate-x-1 transition-transform">Discovery</span>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="col-span-7 border-r border-[#1F2833] p-8 overflow-y-auto custom-scrollbar">
          <div className="flex justify-between items-end mb-12">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl font-black tracking-tighter text-white leading-none uppercase"
              >
                Employee<br />
                <span className="text-[#66FCF1]">Service</span>
              </motion.h2>
            </div>
            <div className="text-right">
              <p className="text-4xl font-mono text-white tracking-tighter">1,284</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#45A29E]">Total Active Records</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <div className="bg-[#1F2833] p-4 border-l-4 border-[#66FCF1]">
              <p className="text-[10px] font-bold uppercase mb-1 text-[#45A29E]">Inter-service Latency</p>
              <p className="text-xl font-mono text-white italic">14ms</p>
            </div>
            <div className="bg-[#1F2833] p-4 border-l-4 border-[#45A29E]">
              <p className="text-[10px] font-bold uppercase mb-1 text-[#45A29E]">DB Connection</p>
              <p className="text-xl font-mono text-white italic">Healthy</p>
            </div>
            <div className="bg-[#1F2833] p-4 border-l-4 border-[#66FCF1]">
              <p className="text-[10px] font-bold uppercase mb-1 text-[#45A29E]">Request Load</p>
              <p className="text-xl font-mono text-white italic">2.4k/m</p>
            </div>
          </div>

          <div className="relative">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black uppercase tracking-widest text-[#45A29E] border-b border-[#1F2833]">
                  <th className="py-4">ID</th>
                  <th className="py-4">Employee Name</th>
                  <th className="py-4">Department</th>
                  <th className="py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm font-bold">
                {employees.map((emp, i) => (
                  <motion.tr 
                    key={emp.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="border-b border-[#1F2833]/30 hover:bg-[#1F2833]/20 transition-colors group"
                  >
                    <td className="py-5 font-mono text-[#66FCF1]">{emp.id}</td>
                    <td className="py-5 text-white group-hover:pl-1 transition-all">{emp.name}</td>
                    <td className="py-5 opacity-70">{emp.dept}</td>
                    <td className={`py-5 text-right font-black tracking-widest text-xs ${emp.status === 'ACTIVE' ? 'text-[#45A29E]' : 'text-yellow-500'}`}>
                      {emp.status}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar: Terminal/Logs */}
        <aside className="col-span-3 bg-[#0a0a0a] p-6 flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <p className="text-[#45A29E] font-bold uppercase tracking-widest text-[10px] flex items-center gap-2">
              <Terminal size={12} /> System Monitoring
            </p>
            <RefreshCw size={12} className="text-[#45A29E] animate-spin-slow cursor-pointer" />
          </div>
          
          <div className="flex-1 font-mono text-[11px] leading-relaxed overflow-y-auto space-y-4 custom-scrollbar pr-2">
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 0.8, scale: 1 }}
                  className="border-l border-[#1F2833] pl-3"
                >
                  <p className="text-[#66FCF1] mb-0.5">{log.time} <span className="opacity-50">[{log.svc}]</span></p>
                  <p className="text-white font-bold">{log.msg}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-8 p-5 border border-[#1F2833] rounded-sm bg-[#0B0C10]">
            <p className="text-[#45A29E] font-bold mb-4 uppercase tracking-widest text-[10px]">Cluster Environment</p>
            <div className="space-y-2 text-[11px] font-mono text-white/80">
              <div className="flex justify-between">
                <span>OS:</span>
                <span className="text-[#66FCF1]">Alpine 3.18</span>
              </div>
              <div className="flex justify-between">
                <span>Docker:</span>
                <span className="text-[#66FCF1]">prod-cluster-01</span>
              </div>
              <div className="flex justify-between">
                <span>Heap:</span>
                <span className="text-[#66FCF1]">512MB / 2GB</span>
              </div>
              <div className="flex justify-between">
                <span>Threads:</span>
                <span className="text-[#66FCF1]">42 Active</span>
              </div>
            </div>
          </div>

          <button className="mt-8 w-full bg-[#66FCF1] text-[#0B0C10] py-4 font-black uppercase tracking-tighter text-xl hover:bg-white transition-all transform active:scale-[0.98]">
            Deploy Update
          </button>
        </aside>
      </main>

      <footer className="px-8 py-4 border-t border-[#1F2833] flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#45A29E]">
        <div className="flex items-center gap-4">
          <span>© 2024 Lumina Enterprise Systems</span>
          <span className="text-[#1F2833]">|</span>
          <span className="flex items-center gap-1"><Cpu size={10} /> Cluster ID: NX-900</span>
        </div>
        <div className="flex gap-8">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#66FCF1]"></span>
            Node: US-EAST-1
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#66FCF1]"></span>
            Cluster Health: 100%
          </div>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1F2833;
          border-radius: 2px;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
