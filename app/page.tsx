"use client";

import { useState, useEffect } from "react";
import { fetchFitnessData } from "../lib/fitness-data";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from "recharts";
import { 
  Users, Activity, Calendar, Dumbbell, Search, Plus, Filter, 
  ChevronRight, ArrowUpRight, ArrowDownRight, Clock, Target 
} from "lucide-react";

export default function FitnessDashboard() {
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("clients");

  useEffect(() => {
    fetchFitnessData().then(setData);
  }, []);

  if (!data) return <div className="p-20 text-center text-gray-400">Loading fitness portal...</div>;

  return (
    <main className="min-h-screen bg-[#F8FAFC] flex font-sans text-slate-900">
      {/* Navigation */}
      <aside className="w-64 border-r bg-white p-6 space-y-10 hidden lg:block">
        <div className="flex items-center gap-2 font-extrabold text-2xl tracking-tighter">
          <div className="bg-emerald-600 p-1.5 rounded-lg text-white"><Activity size={24}/></div>
          FitPro <span className="text-emerald-600">SaaS</span>
        </div>
        <nav className="space-y-1">
          <NavItem icon={<Activity size={18}/>} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <NavItem icon={<Users size={18}/>} label="Client Roster" active={activeTab === 'clients'} onClick={() => setActiveTab('clients')} />
          <NavItem icon={<Dumbbell size={18}/>} label="Workout Plans" active={activeTab === 'workouts'} onClick={() => setActiveTab('workouts')} />
          <NavItem icon={<Calendar size={18}/>} label="Schedule" active={activeTab === 'schedule'} onClick={() => setActiveTab('schedule')} />
        </nav>
      </aside>

      {/* Main Content */}
      <section className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="px-8 py-5 bg-white border-b flex justify-between items-center shadow-sm z-10">
          <h2 className="text-lg font-bold uppercase tracking-widest text-slate-400">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input className="pl-9 pr-4 py-2 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50" placeholder="Search clients..." />
            </div>
            <button className="bg-emerald-600 text-white px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/20">
              <Plus size={16}/> New Client
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-50/50">
          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCard label="Active Clients" value="24" change="+12%" icon={<Users size={20}/>} color="emerald" />
            <StatsCard label="Avg. Attendance" value="88%" change="+5%" icon={<Calendar size={20}/>} color="blue" />
            <StatsCard label="Workouts Logged" value="142" change="+24%" icon={<Dumbbell size={20}/>} color="indigo" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Client List */}
            <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border border-gray-100 overflow-hidden">
              <div className="p-6 border-b flex justify-between items-center bg-white">
                 <span className="font-bold text-slate-800">Priority Clients</span>
                 <button className="text-slate-400 hover:text-emerald-600 transition"><Filter size={18}/></button>
              </div>
              <div className="divide-y divide-slate-50">
                {data.clients.map((client: any) => (
                  <div key={client.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition group cursor-pointer">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">{client.name[0]}</div>
                      <div>
                        <h4 className="font-bold text-slate-800">{client.name}</h4>
                        <span className="text-xs text-slate-400 font-medium">{client.goal} • {client.weight}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-10">
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                          client.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {client.status}
                        </span>
                        <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase flex items-center gap-1 justify-end">
                          <Target size={10}/> {client.attendance} Rate
                        </p>
                      </div>
                      <ChevronRight className="text-slate-300 group-hover:text-emerald-600 transition" size={20}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Side-Card */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-[2rem] border shadow-sm space-y-6">
                <h3 className="font-bold text-slate-800 flex items-center gap-2"><Activity size={18} className="text-emerald-600"/> Goal Progression</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.progressData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="week" hide />
                      <YAxis hide domain={['auto', 'auto']} />
                      <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                      <Line type="monotone" dataKey="muscle" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="pt-4 space-y-3">
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500 font-medium">Muscle Mass</span>
                      <span className="font-bold text-emerald-600">+1.2 lbs</span>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-500 font-medium">Body Fat %</span>
                      <span className="font-bold text-blue-600">-2.4 %</span>
                   </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden group">
                 <Dumbbell className="absolute top-[-20px] right-[-20px] opacity-10 group-hover:scale-150 transition duration-1000" size={140}/>
                 <h4 className="font-bold text-xl mb-3 flex items-center gap-2 relative z-10"><Clock size={20}/> Next Session</h4>
                 <p className="text-sm opacity-80 leading-relaxed font-medium relative z-10">
                   You have a "Power Lifting" session with Alex Rivera starting in 45 minutes. His last session intensity was High.
                 </p>
                 <button className="mt-6 px-6 py-2.5 bg-white text-emerald-700 rounded-xl font-bold text-xs relative z-10 hover:bg-emerald-50 transition">
                   Start Session Log
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function NavItem({ icon, label, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition font-bold text-sm ${
        active ? 'bg-emerald-50 text-emerald-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'
      }`}
    >
      {icon} {label}
    </button>
  );
}

function StatsCard({ label, value, change, icon, color }: any) {
  const colorMap: any = {
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    indigo: 'bg-indigo-50 text-indigo-600'
  };
  return (
    <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-gray-100 flex items-center justify-between transition hover:scale-[1.02] duration-300">
       <div className="space-y-1">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">{label}</p>
          <div className="flex items-end gap-3">
             <h4 className="text-3xl font-extrabold text-slate-800">{value}</h4>
             <span className="text-[10px] font-bold text-emerald-500 pb-1">{change}</span>
          </div>
       </div>
       <div className={`p-4 rounded-2xl ${colorMap[color]}`}>{icon}</div>
    </div>
  );
}
