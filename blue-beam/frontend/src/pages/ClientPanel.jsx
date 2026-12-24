import React, { useState, useEffect } from 'react';
import { Play, Square, Terminal, Wifi, WifiOff, Monitor } from 'lucide-react';

const ClientPanel = () => {
  const [bots, setBots] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  // Simulate fetching accounts from backend
  useEffect(() => {
    // fetch(`/api/client/sync/device-123`).then(...)
    setBots([
      { id: 1, platform: 'YouTube', user: 'watch_bot_01', status: 'Offline', action: '-' },
      { id: 2, platform: 'Instagram', user: 'like_bot_05', status: 'Offline', action: '-' },
    ]);
  }, []);

  const toggleAll = () => {
    const newState = !isRunning;
    setIsRunning(newState);
    
    const newBots = bots.map(bot => ({
      ...bot,
      status: newState ? 'Online' : 'Offline',
      action: newState ? 'Watching...' : '-'
    }));
    setBots(newBots);

    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] System ${newState ? 'Started' : 'Stopped'} by user.`]);
  };

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [`[${timestamp}] ${msg}`, ...prev].slice(0, 50)); // Keep last 50
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Bot Command Center</h1>
          <p className="text-gray-400 text-sm mt-1">Device ID: PC-WORKSTATION-01 • Online</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={toggleAll}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all shadow-lg ${
              isRunning 
                ? 'bg-red-500/10 text-red-400 border border-red-500/50 hover:bg-red-500/20' 
                : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-500/20'
            }`}
          >
            {isRunning ? <Square size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            {isRunning ? 'Stop All' : 'Start All'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bot Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {bots.map((bot) => (
            <div key={bot.id} className="bg-[#1e1e1e] p-4 rounded-xl border border-gray-800 relative overflow-hidden group hover:border-gray-700 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${bot.status === 'Online' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-800 text-gray-500'}`}>
                    <Monitor size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-200">{bot.user}</h3>
                    <p className="text-xs text-gray-500">{bot.platform}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${bot.status === 'Online' ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`} />
                  <span className="text-xs font-mono text-gray-400">{bot.status}</span>
                </div>
              </div>
              
              <div className="bg-[#121212] rounded p-2 text-sm font-mono text-gray-400 flex items-center gap-2">
                <Terminal size={14} />
                {bot.action}
              </div>
            </div>
          ))}
        </div>

        {/* Live Console */}
        <div className="bg-[#121212] border border-gray-800 rounded-xl p-4 h-[500px] flex flex-col">
          <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
            <Terminal size={16} className="text-gray-400" />
            <h3 className="font-bold text-gray-300">Live Activity Log</h3>
          </div>
          <div className="flex-1 overflow-y-auto space-y-1 font-mono text-xs scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
            {logs.length === 0 && <span className="text-gray-600 italic">Waiting for events...</span>}
            {logs.map((log, i) => (
              <div key={i} className="text-gray-300 break-all border-l-2 border-blue-500/30 pl-2">{log}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientPanel;