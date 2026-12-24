import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, Download, RefreshCw, Settings as SettingsIcon } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalAccounts: 0, activeBots: 0, downloads: 0 });
  const [accounts, setAccounts] = useState([]);
  const [newAccount, setNewAccount] = useState({ platform: 'YouTube', email: '', password: '' });

  // Simulated Data Load
  useEffect(() => {
    // fetch('/api/admin/dashboard').then(res => res.json()).then(setStats);
    setStats({ totalAccounts: 124, activeBots: 89, downloads: 452 });
    
    // Mock existing accounts
    setAccounts([
      { _id: 1, platform: 'YouTube', email: 'bot_user_1@gmail.com', status: 'Active' },
      { _id: 2, platform: 'Instagram', email: 'insta_farm_02', status: 'Inactive' },
    ]);
  }, []);

  const handleAddAccount = () => {
    // API Call to POST /api/admin/accounts
    setAccounts([...accounts, { ...newAccount, _id: Date.now(), status: 'Active' }]);
    setNewAccount({ platform: 'YouTube', email: '', password: '' });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Control Center</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors border border-gray-700">
            <RefreshCw size={18} /> Sync All
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg shadow-blue-500/20">
            <Plus size={18} /> Add Account
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Accounts" value={stats.totalAccounts} icon={<Users />} color="blue" />
        <StatCard title="Active Bots" value={stats.activeBots} icon={<Activity />} color="green" />
        <StatCard title="Total Downloads" value={stats.downloads} icon={<Download />} color="purple" />
      </div>

      {/* Distribution Section */}
      <div className="bg-[#1e1e1e] p-6 rounded-xl border border-gray-800">
        <h3 className="text-lg font-semibold mb-4 text-gray-300">Distribution Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <DistributionCard type="Windows" file="BlueBeam_Setup.exe" />
          <DistributionCard type="Android" file="BlueBeam_v1.0.apk" />
          <DistributionCard type="Config" file="global_config.json" />
        </div>
      </div>

      {/* Account Management Form */}
      <div className="bg-[#1e1e1e] p-6 rounded-xl border border-gray-800">
        <h3 className="text-lg font-semibold mb-4 text-gray-300">Add New Bot Account</h3>
        <form onSubmit={(e) => { e.preventDefault(); handleAddAccount(); }} className="flex gap-4 mb-6">
          <select 
            className="bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={newAccount.platform}
            onChange={(e) => setNewAccount({...newAccount, platform: e.target.value})}
          >
            <option>YouTube</option>
            <option>Instagram</option>
            <option>TikTok</option>
          </select>
          <input 
            type="text" placeholder="Email / Username" 
            className="flex-1 bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={newAccount.email}
            onChange={(e) => setNewAccount({...newAccount, email: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" 
            className="flex-1 bg-[#2a2a2a] border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={newAccount.password}
            onChange={(e) => setNewAccount({...newAccount, password: e.target.value})}
          />
          <button type="submit" className="px-6 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors">
            Add
          </button>
        </form>

        {/* Account List Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-sm border-b border-gray-800">
                <th className="p-3">Platform</th>
                <th className="p-3">Credentials</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc) => (
                <tr key={acc._id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="p-3 font-medium">{acc.platform}</td>
                  <td className="p-3 text-gray-400">{acc.email}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      acc.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {acc.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <button className="text-gray-400 hover:text-white">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-[#1e1e1e] p-6 rounded-xl border border-gray-800 relative overflow-hidden group hover:border-gray-700 transition-all">
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      {icon}
    </div>
    <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{title}</p>
    <p className="text-3xl font-bold mt-2 text-white">{value}</p>
    <div className={`absolute bottom-0 left-0 w-full h-1 bg-${color}-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
  </div>
);

const DistributionCard = ({ type, file }) => (
  <button className="flex items-center gap-4 p-4 bg-[#252525] hover:bg-[#2a2a2a] border border-gray-700 rounded-lg transition-all group">
    <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors">
      <Download size={20} />
    </div>
    <div className="text-left">
      <p className="font-medium text-gray-200">{type} Setup</p>
      <p className="text-xs text-gray-500">{file}</p>
    </div>
  </button>
);

const Users = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Activity = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>;

export default AdminDashboard;