import React from 'react';
import { Download, CheckCircle, Cpu, Smartphone } from 'lucide-react';

const DownloadPortal = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#121212] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="z-10 text-center max-w-2xl px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
          <CheckCircle size={14} /> v1.0.4 Stable Release
        </div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
          Automate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Growth</span>
        </h1>
        <p className="text-lg text-gray-400 mb-10 leading-relaxed">
          Deploy distributed bot networks across Windows PCs and Android Mobile devices. 
          Seamless sync, real-time monitoring, and infinite scalability.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <DownloadButton 
            label="Windows Setup" 
            subLabel="Windows 10/11 Compatible" 
            icon={<Cpu size={24} />} 
            file="BlueBeam_Setup.exe" 
          />
          <DownloadButton 
            label="Android App" 
            subLabel="Android 8.0+" 
            icon={<Smartphone size={24} />} 
            file="BlueBeam_v1.0.apk" 
          />
        </div>

        <div className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-4 text-sm text-gray-500 inline-block">
          <p>Instructions: Run the setup → Select installation folder → Launch application.</p>
          <p className="mt-1 text-gray-400">Your accounts will appear automatically upon first launch.</p>
        </div>
      </div>
    </div>
  );
};

const DownloadButton = ({ label, subLabel, icon, file }) => (
  <button className="group relative flex items-center justify-between p-6 bg-[#1e1e1e] hover:bg-[#252525] border border-gray-800 hover:border-blue-500/50 rounded-xl transition-all duration-300 text-left w-full">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors text-gray-400">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-lg text-gray-200 group-hover:text-white">{label}</h3>
        <p className="text-xs text-gray-500">{subLabel}</p>
      </div>
    </div>
    <div className="flex items-center gap-2 text-gray-400 group-hover:text-blue-400 transition-colors">
      <span className="text-sm font-mono hidden md:inline">{file}</span>
      <Download size={20} />
    </div>
  </button>
);

export default DownloadPortal;