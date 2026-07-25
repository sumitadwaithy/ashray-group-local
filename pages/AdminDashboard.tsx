import React, { useMemo } from 'react';
import { Home, Users, Briefcase, MessageCircle, Calendar, Plus, Sparkles, IndianRupee, Eye, User, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { Property, Agent, AgentApplication, Lead } from '../types';


interface Props {
  properties: Property[];
  leads: Lead[];
  agents: Agent[];
  applications: AgentApplication[];
  currentUser?: { name: string };
  setActiveTab: (tab: any) => void;
}

const AdminDashboard: React.FC<Props> = ({
  properties,
  leads,
  agents,
  applications,
  currentUser,
  setActiveTab
}) => {

  // --- Dashboard Data ---
  const stats = useMemo(() => {
    const totalRevenue = properties.reduce((acc, p) => {
      const soldPlots = p.inventory?.filter(i => i.status === 'Sold') || [];
      return acc + soldPlots.reduce((sum, plot) => sum + (plot.price || p.price), 0);
    }, 0);

    return {
      totalLeads: leads.length,
      newLeads: leads.filter(l => l.status === 'New Enquiry').length,
      totalProperties: properties.length,
      totalRevenue,
      activeAgents: agents.filter(a => a.status === 'Active').length,
      pendingApps: applications.filter(a => a.status === 'pending').length
    };
  }, [leads, properties, agents, applications]);

  const leadTrendData = [
    { name: 'Mon', leads: 4 },
    { name: 'Tue', leads: 7 },
    { name: 'Wed', leads: 5 },
    { name: 'Thu', leads: 12 },
    { name: 'Fri', leads: 9 },
    { name: 'Sat', leads: 15 },
    { name: 'Sun', leads: 10 },
  ];

  const propertyStatusData = [
    { name: 'Available', value: properties.filter(p => p.status === 'Available').length },
    { name: 'Sold', value: properties.filter(p => p.status === 'Sold').length },
    { name: 'Reserved', value: properties.filter(p => p.status === 'Reserved').length },
  ];

  // Keep operational states recognizable while using the public site's red/yellow palette.
  const COLORS = ['#16a34a', '#dc2626', '#ca8a04'];

  return (
    <div className="min-h-screen bg-gray-50 flex relative font-sans max-sm:overflow-x-hidden">

        <div className="flex-1 overflow-y-auto p-10 space-y-10 max-sm:min-w-0 max-sm:p-4 max-sm:space-y-6">
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 max-sm:space-y-6">
              {/* Welcome Section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 max-sm:gap-4">
                <div className="max-sm:min-w-0">
                  <h1 className="text-3xl font-black text-gray-900 tracking-tight max-sm:text-2xl">Welcome back, {currentUser?.name}! 👋</h1>
                  <p className="text-gray-500 mt-1 font-medium">Here's what's happening with Ashray Group today.</p>
                </div>
                <div className="flex items-center gap-3 max-sm:grid max-sm:grid-cols-2">
                  <button className="bg-white border border-gray-200 text-gray-700 px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm max-sm:justify-center max-sm:px-4 max-sm:text-xs">
                    <Calendar size={18} />
                    Last 30 Days
                  </button>
                  <button onClick={() => setActiveTab('properties')} className="bg-red-600 text-white px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-200 max-sm:justify-center max-sm:px-4 max-sm:text-xs">
                    <Plus size={18} />
                    New Property
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-sm:gap-4">
                <DashboardStatCard 
                  title="Total Revenue" 
                  value={`₹${(stats.totalRevenue / 10000000).toFixed(2)} Cr`} 
                  change="+12.5%" 
                  isUp={true} 
                  icon={<IndianRupee size={24} />} 
                  color="bg-emerald-50 text-emerald-600" 
                />
                <DashboardStatCard 
                  title="Total Leads" 
                  value={stats.totalLeads} 
                  change="+8.2%" 
                  isUp={true} 
                  icon={<Users size={24} />} 
                  color="bg-red-50 text-red-600"
                />
                <DashboardStatCard 
                  title="Properties" 
                  value={stats.totalProperties} 
                  change="-2.4%" 
                  isUp={false} 
                  icon={<Home size={24} />} 
                  color="bg-yellow-50 text-yellow-700"
                />
                <DashboardStatCard 
                  title="Active Agents" 
                  value={stats.activeAgents} 
                  change="+4.1%" 
                  isUp={true} 
                  icon={<Briefcase size={24} />} 
                  color="bg-red-100 text-red-700"
                />
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 max-sm:gap-4">
                <div className="xl:col-span-2 bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm max-sm:min-w-0 max-sm:p-4 max-sm:rounded-2xl">
                  <div className="flex items-center justify-between mb-8 max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:mb-6">
                    <div>
                      <h3 className="text-lg font-black text-gray-900">Lead Generation Trend</h3>
                      <p className="text-sm text-gray-400 font-medium">Weekly performance overview</p>
                    </div>
                    <select className="bg-gray-50 border-none rounded-xl text-xs font-bold px-4 py-2">
                      <option>This Week</option>
                      <option>Last Week</option>
                    </select>
                  </div>
                  <div className="h-[350px] w-full max-sm:h-[260px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={leadTrendData}>
                        <defs>
                          <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#dc2626" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                        <Tooltip 
                          contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                          itemStyle={{fontWeight: 'bold', color: '#dc2626'}}
                        />
                        <Area type="monotone" dataKey="leads" stroke="#dc2626" strokeWidth={4} fillOpacity={1} fill="url(#colorLeads)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm flex flex-col max-sm:min-w-0 max-sm:p-4 max-sm:rounded-2xl">
                  <h3 className="text-lg font-black text-gray-900 mb-2">Inventory Status</h3>
                  <p className="text-sm text-gray-400 font-medium mb-8">Plot availability distribution</p>
                  <div className="flex-1 flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={propertyStatusData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={8}
                          dataKey="value"
                        >
                          {propertyStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-2xl font-black text-gray-900">{stats.totalProperties}</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-8 max-sm:grid-cols-1 max-sm:gap-3 max-sm:mt-6">
                    {propertyStatusData.map((item, idx) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[idx]}}></div>
                        <span className="text-xs font-bold text-gray-600">{item.name}</span>
                        <span className="text-xs font-medium text-gray-400 ml-auto">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Activity & Quick Actions */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 max-sm:gap-4">
                {/* Recent Leads */}
                <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm max-sm:min-w-0 max-sm:p-4 max-sm:rounded-2xl">
                  <div className="flex items-center justify-between mb-8 max-sm:mb-6">
                    <h3 className="text-lg font-black text-gray-900">Recent Enquiries</h3>
                    <button onClick={() => setActiveTab('leads')} className="text-red-600 text-xs font-bold hover:underline">View All</button>
                  </div>
                  <div className="space-y-6">
                    {leads.slice(0, 5).map(lead => (
                      <div key={lead.id} className="flex items-center gap-4 group cursor-pointer max-sm:items-start max-sm:gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-red-50 group-hover:text-red-600 transition-all max-sm:h-10 max-sm:w-10 max-sm:rounded-xl max-sm:shrink-0">
                          <User size={20} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-900 truncate">{lead.name}</p>
                          <p className="text-xs text-gray-400 font-medium truncate">{lead.interest}</p>
                        </div>
                        <div className="text-right max-sm:shrink-0">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{new Date(lead.date).toLocaleDateString()}</p>
                          <span className="px-2 py-1 rounded-lg bg-red-50 text-red-600 text-[10px] font-bold">{lead.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions / Featured Properties */}
                <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm max-sm:min-w-0 max-sm:p-4 max-sm:rounded-2xl">
                  <div className="flex items-center justify-between mb-8 max-sm:mb-6">
                    <h3 className="text-lg font-black text-gray-900">Top Performing Projects</h3>
                    <button onClick={() => setActiveTab('properties')} className="text-red-600 text-xs font-bold hover:underline">Manage All</button>
                  </div>
                  <div className="space-y-6">
                    {properties.slice(0, 3).map(prop => (
                      <div key={prop.id} className="flex items-center gap-4 max-sm:gap-3">
                        <img src={prop.images[0]} className="w-16 h-16 rounded-2xl object-cover shadow-sm max-sm:h-12 max-sm:w-12 max-sm:rounded-xl max-sm:shrink-0" alt="" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-900 truncate">{prop.title}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                              <Eye size={12} /> {prop.stats?.views || 0}
                            </span>
                            <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                              <MessageCircle size={12} /> {prop.stats?.enquiries || 0}
                            </span>
                          </div>
                        </div>
                        <div className="text-right max-sm:shrink-0">
                          <p className="text-sm font-black text-gray-900">₹{(prop.price / 100000).toFixed(1)}L</p>
                          <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">High Demand</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-10 p-6 bg-red-600 rounded-[24px] text-white relative overflow-hidden group cursor-pointer shadow-xl shadow-red-200 max-sm:mt-8 max-sm:p-5 max-sm:rounded-2xl">
                    <div className="relative z-10">
                      <h4 className="text-lg font-black mb-1">Need Help?</h4>
                      <p className="text-sm text-red-100 font-medium mb-4">Check our documentation or contact support.</p>
                      <button className="bg-white text-red-600 px-6 py-2 rounded-xl font-bold text-xs hover:bg-gray-50 transition-all">Get Support</button>
                    </div>
                    <Sparkles className="absolute -right-4 -bottom-4 w-32 h-32 text-red-500 opacity-20 group-hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>
              </div>
            </div>

        </div>
    </div>
  );
};

const DashboardStatCard: React.FC<{
  title: string;
  value: string | number;
  change: string;
  isUp: boolean;
  icon: React.ReactNode;
  color: string;
}> = ({ title, value, change, isUp, icon, color }) => (
  <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-all group max-sm:p-5 max-sm:rounded-2xl">
    <div className="flex items-center justify-between mb-6 max-sm:mb-5">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center transition-transform group-hover:scale-110 duration-500 max-sm:h-12 max-sm:w-12 max-sm:rounded-xl`}>
        {icon}
      </div>
      <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg ${isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
        {isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {change}
      </div>
    </div>
    <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-1">{title}</p>
    <h3 className="text-2xl font-black text-gray-900 tracking-tight max-sm:text-xl">{value}</h3>
  </div>
);

export default AdminDashboard;
