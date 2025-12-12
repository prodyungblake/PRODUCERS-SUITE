import React, { useState, useEffect } from 'react';
import { Radio, Disc, ShieldCheck, AlertTriangle, ExternalLink, Loader2, BarChart2, Activity, UploadCloud } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MOCK_PLACEMENTS, MOCK_PLACEMENT_STATS } from '../constants';
import { PlacementMatch, BeatMetadata } from '../types';
import { analyzeAudioMetadata } from '../services/geminiService';

interface PlacementMonitorProps {
  onAddBeats: (beats: BeatMetadata[]) => void;
}

const PlacementMonitor: React.FC<PlacementMonitorProps> = ({ onAddBeats }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanMessage, setScanMessage] = useState('Idle');
  const [recentMatches, setRecentMatches] = useState<PlacementMatch[]>(MOCK_PLACEMENTS);
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly'>('weekly');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];

    setIsScanning(true);
    setScanProgress(5);
    setScanMessage(`Analyzing "${file.name}"...`);

    // 1. Analyze File
    const analysis = await analyzeAudioMetadata(file.name, "3:00");
    setScanProgress(15);
    setScanMessage('Adding to Beat Library...');

    // 2. Save to Beat Manager
    const newBeat: BeatMetadata = {
      id: Math.random().toString(36).substr(2, 9),
      filename: file.name,
      genre: analysis?.genre || 'Unknown',
      bpm: analysis?.bpm || 120,
      key: analysis?.key || 'C Maj',
      mood: analysis?.mood || 'chill',
      uploadedAt: new Date().toLocaleDateString(),
      tags: analysis?.tags || ['beat', 'instrumental'],
    };
    onAddBeats([newBeat]);

    // 3. Start Monitoring Scan
    startScanSequence(file.name);
  };

  const startScan = () => {
    if (isScanning) return;
    startScanSequence();
  };

  const startScanSequence = (trackName: string = "Global Library") => {
    setIsScanning(true);
    setScanProgress(20);
    setScanMessage(trackName === "Global Library" ? 'Initializing Audio Fingerprint...' : `Generating Fingerprint for ${trackName}...`);

    // Simulation sequence
    const sequence = [
      { p: 30, msg: 'Hashing audio signatures...' },
      { p: 50, msg: 'Querying Spotify Database...' },
      { p: 70, msg: 'Querying Apple Music API...' },
      { p: 90, msg: 'Analyzing Soundcloud uploads...' },
      { p: 100, msg: 'Scan Complete.' }
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step >= sequence.length) {
        clearInterval(interval);
        setIsScanning(false);
        setScanMessage('Scan Complete');
        
        // If it was a specific track, maybe add a mock match for it
        if (trackName !== "Global Library") {
             const newMatch: PlacementMatch = {
                id: Math.random().toString(),
                beatName: trackName,
                artistName: 'Lil Future',
                songTitle: 'New Heat',
                platform: 'SoundCloud',
                detectedAt: new Date().toLocaleDateString(),
                streams: 154,
                status: 'Unclaimed'
            };
            setRecentMatches(prev => [newMatch, ...prev]);
        } else {
             // Add a mock "new" find for global scan
            const newMatch: PlacementMatch = {
                id: Math.random().toString(),
                beatName: 'Unreleased Pack 4',
                artistName: 'New Rapper 2024',
                songTitle: 'My Time Now',
                platform: 'YouTube',
                detectedAt: new Date().toLocaleDateString(),
                streams: 1200,
                status: 'Unclaimed'
            };
            setRecentMatches(prev => [newMatch, ...prev]);
        }
        return;
      }

      setScanProgress(sequence[step].p);
      setScanMessage(sequence[step].msg);
      step++;
    }, 800);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Radio className="text-brandRed animate-pulse-slow" /> Placement Monitor
          </h2>
          <p className="text-gray-400">Content ID & DSP Fingerprinting System</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
                <p className="text-xs text-gray-500 uppercase tracking-widest">Database Status</p>
                <p className="text-green-500 font-mono text-sm">CONNECTED (4 DSPs)</p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scanner Card */}
        <div className="bg-card p-8 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
            {/* Background Effects */}
            <div className={`absolute inset-0 bg-gradient-to-b from-brandRed/5 to-transparent transition-opacity duration-1000 ${isScanning ? 'opacity-100' : 'opacity-20'}`}></div>
            
            {/* Main Pulse UI */}
            <div className="relative mb-8">
                {/* Ripples */}
                {isScanning && (
                   <>
                    <div className="absolute inset-0 rounded-full border border-brandRed/30 animate-[ping_2s_linear_infinite]"></div>
                    <div className="absolute inset-0 rounded-full border border-brandRed/20 animate-[ping_2s_linear_infinite_1s]"></div>
                   </>
                )}

                <div className={`w-48 h-48 rounded-full border-4 flex items-center justify-center relative z-10 transition-all duration-500 cursor-pointer hover:scale-105 group
                    ${isScanning ? 'border-brandRed bg-brandRed/10 shadow-[0_0_50px_rgba(255,0,0,0.3)]' : 'border-white/10 bg-black/40 hover:border-brandRed/50'}
                `} onClick={startScan}>
                    {isScanning ? (
                         <Loader2 size={64} className="text-brandRed animate-spin" />
                    ) : (
                         <Disc size={64} className="text-gray-600 group-hover:text-brandRed transition-colors duration-500" />
                    )}
                </div>
            </div>

            <div className="text-center z-10 w-full max-w-xs">
                <h3 className="text-xl font-bold text-white mb-2">
                    {isScanning ? 'Scanning Networks...' : 'Global Library Scan'}
                </h3>
                <p className="text-gray-400 text-sm mb-6 h-5">
                    {isScanning ? scanMessage : 'Check for unauthorized uploads'}
                </p>
                
                {isScanning && (
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                        <div 
                            className="bg-brandRed h-full transition-all duration-500 ease-out"
                            style={{ width: `${scanProgress}%` }}
                        ></div>
                    </div>
                )}

                {!isScanning && (
                    <div className="space-y-4">
                        <button 
                            onClick={startScan}
                            className="bg-brandRed text-white px-8 py-3 rounded-full font-bold hover:bg-red-600 transition-all shadow-lg hover:shadow-red-900/40 w-full"
                        >
                            Scan All Beats
                        </button>
                        
                        <div className="relative">
                            <input 
                                type="file" 
                                accept="audio/*"
                                onChange={handleFileUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <button className="text-sm text-gray-400 hover:text-white flex items-center justify-center gap-2 w-full py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
                                <UploadCloud size={16} /> Monitor Specific Track
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Stats Chart */}
        <div className="lg:col-span-2 bg-card p-6 rounded-2xl border border-white/5 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <BarChart2 className="text-primary" size={20} /> Match Statistics
                </h3>
                <div className="flex bg-black/40 rounded-lg p-1">
                    <button 
                        onClick={() => setTimeRange('daily')}
                        className={`px-4 py-1.5 text-xs rounded-md font-medium transition-all ${timeRange === 'daily' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                        Daily
                    </button>
                    <button 
                         onClick={() => setTimeRange('weekly')}
                         className={`px-4 py-1.5 text-xs rounded-md font-medium transition-all ${timeRange === 'weekly' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                        Weekly
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_PLACEMENT_STATS}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="day" stroke="#666" fontSize={12} axisLine={false} tickLine={false} dy={10} />
                        <YAxis stroke="#666" fontSize={12} axisLine={false} tickLine={false} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#121218', border: '1px solid #333', borderRadius: '8px' }}
                            itemStyle={{ color: '#00FFAA' }}
                            cursor={{ fill: '#ffffff0a' }}
                        />
                        <Bar 
                            dataKey="matches" 
                            fill="#FF0000" 
                            radius={[4, 4, 0, 0]} 
                            barSize={30}
                            fillOpacity={0.8}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

      </div>

      {/* Match History List */}
      <div className="bg-card rounded-2xl border border-white/5 overflow-hidden">
         <div className="p-6 border-b border-white/5 flex justify-between items-center">
            <h3 className="font-bold text-lg flex items-center gap-2">
                <ShieldCheck className="text-secondary" size={20} /> Detected Placements
            </h3>
            <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">Last checked: Just now</span>
         </div>
         
         <div className="overflow-x-auto">
             <table className="w-full text-left">
                 <thead className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                     <tr>
                         <th className="p-4 pl-6">Beat Name</th>
                         <th className="p-4">Detected Artist / Song</th>
                         <th className="p-4">Platform</th>
                         <th className="p-4">Date Detected</th>
                         <th className="p-4">Est. Streams</th>
                         <th className="p-4">Status</th>
                         <th className="p-4 pr-6">Action</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5 text-sm">
                     {recentMatches.map((match) => (
                         <tr key={match.id} className="hover:bg-white/5 transition-colors group">
                             <td className="p-4 pl-6 font-medium text-white flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center text-gray-500">
                                    <MusicIcon />
                                </div>
                                {match.beatName}
                             </td>
                             <td className="p-4">
                                <div className="font-medium text-white">{match.songTitle}</div>
                                <div className="text-gray-500 text-xs">{match.artistName}</div>
                             </td>
                             <td className="p-4">
                                <span className={`flex items-center gap-2 ${
                                    match.platform === 'Spotify' ? 'text-green-400' :
                                    match.platform === 'YouTube' ? 'text-red-400' :
                                    match.platform === 'Apple Music' ? 'text-pink-400' : 'text-orange-400'
                                }`}>
                                   {getPlatformIcon(match.platform)} {match.platform}
                                </span>
                             </td>
                             <td className="p-4 text-gray-400">{match.detectedAt}</td>
                             <td className="p-4 font-mono text-gray-300">{match.streams.toLocaleString()}</td>
                             <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${
                                    match.status === 'Licensed' ? 'bg-green-500/20 text-green-400' :
                                    match.status === 'Unclaimed' ? 'bg-yellow-500/20 text-yellow-400' :
                                    'bg-red-500/20 text-red-400'
                                }`}>
                                    {match.status}
                                </span>
                             </td>
                             <td className="p-4 pr-6">
                                <button className="text-gray-400 hover:text-white transition-colors">
                                    <ExternalLink size={16} />
                                </button>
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

// Helper Icons
const MusicIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
);

const getPlatformIcon = (platform: string) => {
    // Returns simple circle indicators for demo, or could use Lucide icons
    return <div className="w-2 h-2 rounded-full bg-current"></div>;
};

export default PlacementMonitor;