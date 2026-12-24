import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import ClientPanel from './pages/ClientPanel';
import DownloadPortal from './pages/DownloadPortal';
import { Shield, Monitor, Download, LayoutDashboard, Users, Settings, LogOut } from 'lucide-react';

// Simple Sidebar Component
const Sidebar = ({ activeTab, setActiveTab, role }) => {
  return (
    <div className="w-64 h-screen bg-[#1a1a1a] border-r border-gray-800 flex flex-col p-4">
      <div className="flex items-center gap-2 mb-8 text-blue-500 font-bold text-xl tracking-wider">
        <Shield size={24} />
        <span>BLUE BEAM</span>
      </div>
      
      <nav className="flex flex-col gap-2">
        {role === 'admin' ? (
          <>
            <NavItem icon={<LayoutDashboard />} label="Dashboard" id="dashboard" />
            <NavItem icon={<Users />} label="Accounts" id="accounts" />
            <NavItem icon={<Settings />} label="Settings" id="settings" />
          </>
        ) : (
          <>
            <NavItem icon={<Monitor />} label="Bot Control" id="panel" />
          </>
        )}
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-800">
        <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, id }) => (
  <button
    onClick={() => window.location.hash = `#/admin/${id}`}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      window.location.hash.includes(id) 
        ? 'bg-blue-600/20 text-blue-400 border-l-2 border-blue-500' 
        : 'hover:bg-gray-800 text-gray-400 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

function App() {
  const [userRole, setUserRole] = useState('admin'); // Mock state for demo

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#121212] text-gray-100 font-sans selection:bg-blue-500/30">
        <Routes>
          {/* Public Portal */}
          <Route path="/" element={<DownloadPortal />} />
          
          {/* Admin View */}
          <Route path="/admin/*" element={
            <div className="flex">
              <Sidebar activeTab="" setActiveTab={() => {}} role="admin" />
              <main className="flex-1 p-8 overflow-y-auto h-screen">
                <AdminDashboard />
              </main>
            </div>
          } />

          {/* Client View */}
          <Route path="/client" element={
            <div className="flex">
              <Sidebar activeTab="" setActiveTab={() => {}} role="client" />
              <main className="flex-1 p-8 overflow-y-auto h-screen">
                <ClientPanel />
              </main>
            </div>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;