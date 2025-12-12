import React, { useState, useRef } from 'react';
import { Check, Loader2, Youtube, Instagram, FileAudio, Share2, HardDrive, Smartphone, Wand2, Calendar, PlayCircle, Music, Image as ImageIcon, MonitorPlay, UploadCloud, X, Film } from 'lucide-react';
import { PipelineStep } from '../types';
import { generateShortsMetadata, generateVideoMetadata, ShortsMetadata } from '../services/geminiService';

// Mock beats for the selector
const MOCK_AVAILABLE_BEATS = [
  { id: '1', name: 'Midnight Tokyo (Lofi)', genre: 'Lofi' },
  { id: '2', name: 'Drill Sergeant (Drill)', genre: 'Drill' },
  { id: '3', name: 'Summer Vibes (Pop)', genre: 'Pop' },
];

const WorkflowEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'shorts' | 'audio2video'>('pipeline');
  
  // Pipeline State
  const [pipelineActive, setPipelineActive] = useState(false);
  const [steps, setSteps] = useState<PipelineStep[]>([
    { id: 1, name: 'Audio Analysis', status: 'pending', description: 'Detecting BPM, Key & Genre' },
    { id: 2, name: 'Metadata Generation', status: 'pending', description: 'Creating JSON & ID3 Tags' },
    { id: 3, name: 'Video Rendering', status: 'pending', description: 'Generating Visualizer 1080p' },
    { id: 4, name: 'YouTube Upload', status: 'pending', description: 'Scheduling for 6:00 PM EST' },
    { id: 5, name: 'Cloud Sync', status: 'pending', description: 'Backup to Google Drive' },
    { id: 6, name: 'Social Blast', status: 'pending', description: 'Posting Snippets to IG/TikTok' },
  ]);

  // Shorts Generator State
  const [selectedBeat, setSelectedBeat] = useState(MOCK_AVAILABLE_BEATS[0]);
  const [visualStyle, setVisualStyle] = useState<'neon' | 'bw' | 'vhs'>('neon');
  const [metadata, setMetadata] = useState<ShortsMetadata>({ title: '', description: '', hashtags: [] });
  const [isGeneratingMeta, setIsGeneratingMeta] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'scheduled'>('idle');
  const [scheduleTime, setScheduleTime] = useState('');

  // Audio2Video (TunesToTube) State
  const [a2vAudio, setA2vAudio] = useState<File | null>(null);
  const [a2vImage, setA2vImage] = useState<File | null>(null);
  const [a2vImagePreview, setA2vImagePreview] = useState<string | null>(null);
  const [a2vMeta, setA2vMeta] = useState({ title: '', description: '', tags: '', privacy: 'public' });
  const [a2vStatus, setA2vStatus] = useState<'idle' | 'encoding' | 'uploading' | 'complete'>('idle');
  const [a2vProgress, setA2vProgress] = useState(0);

  const startPipeline = () => {
    setPipelineActive(true);
    let currentStep = 0;

    const runStep = () => {
      if (currentStep >= steps.length) {
        setPipelineActive(false);
        return;
      }

      setSteps(prev => prev.map((s, idx) => 
        idx === currentStep ? { ...s, status: 'processing' } : s
      ));

      // Simulate processing time
      setTimeout(() => {
        setSteps(prev => prev.map((s, idx) => 
          idx === currentStep ? { ...s, status: 'completed' } : s
        ));
        currentStep++;
        runStep();
      }, 1500);
    };

    runStep();
  };

  const handleAiAutoFill = async () => {
    setIsGeneratingMeta(true);
    const result = await generateShortsMetadata(selectedBeat.name, selectedBeat.genre);
    setMetadata(result);
    setIsGeneratingMeta(false);
  };

  const handleScheduleShort = () => {
    setUploadStatus('uploading');
    setTimeout(() => {
      setUploadStatus('scheduled');
    }, 2000);
  };

  // --- Audio 2 Video Logic ---

  const handleA2vAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setA2vAudio(file);
      // Auto-generate metadata base
      setIsGeneratingMeta(true);
      const meta = await generateVideoMetadata(file.name);
      setA2vMeta({
        ...a2vMeta,
        title: meta.title,
        description: meta.description,
        tags: meta.hashtags.join(', ')
      });
      setIsGeneratingMeta(false);
    }
  };

  const handleA2vImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setA2vImage(file);
      setA2vImagePreview(URL.createObjectURL(file));
    }
  };

  const startA2vProcess = () => {
    if (!a2vAudio || !a2vImage) return;
    
    setA2vStatus('encoding');
    setA2vProgress(0);

    // Simulate FFmpeg encoding
    const encodeInterval = setInterval(() => {
      setA2vProgress(prev => {
        if (prev >= 100) {
          clearInterval(encodeInterval);
          startA2vUpload();
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  const startA2vUpload = () => {
    setA2vStatus('uploading');
    setA2vProgress(0);
    
    // Simulate YouTube Upload
    const uploadInterval = setInterval(() => {
      setA2vProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          setA2vStatus('complete');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const resetA2v = () => {
    setA2vAudio(null);
    setA2vImage(null);
    setA2vImagePreview(null);
    setA2vMeta({ title: '', description: '', tags: '', privacy: 'public' });
    setA2vStatus('idle');
    setA2vProgress(0);
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col">
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
           <h2 className="text-3xl font-bold text-white mb-1">Workflow Automation</h2>
           <p className="text-gray-400">Manage your release pipeline.</p>
        </div>
        
        <div className="flex bg-black/40 p-1 rounded-lg border border-white/10 overflow-x-auto max-w-full">
          <button 
            onClick={() => setActiveTab('pipeline')}
            className={`px-6 py-2 rounded-md font-medium transition-all whitespace-nowrap ${activeTab === 'pipeline' ? 'bg-primary text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Daily Pipeline
          </button>
          <button 
             onClick={() => setActiveTab('shorts')}
             className={`px-6 py-2 rounded-md font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'shorts' ? 'bg-secondary text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            <Youtube size={16} /> Shorts Studio
          </button>
          <button 
             onClick={() => setActiveTab('audio2video')}
             className={`px-6 py-2 rounded-md font-medium transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'audio2video' ? 'bg-brandRed text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            <MonitorPlay size={16} /> Static Video Maker
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-card rounded-2xl border border-white/5 overflow-hidden min-h-[600px] relative">
        
        {/* PIPELINE VIEW */}
        {activeTab === 'pipeline' && (
          <div className="p-10 flex flex-col items-center justify-center h-full animate-in fade-in duration-300">
             <div className="max-w-3xl w-full">
                <div className="flex justify-center mb-12">
                  <button 
                    onClick={startPipeline}
                    disabled={pipelineActive}
                    className={`
                      relative group px-10 py-5 bg-transparent border-2 border-primary text-primary font-bold text-xl rounded-full 
                      transition-all duration-300 overflow-hidden
                      ${pipelineActive ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[0_0_30px_rgba(0,255,170,0.4)] hover:bg-primary/10 hover:scale-105'}
                    `}
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {pipelineActive ? <Loader2 className="animate-spin w-6 h-6" /> : <ZapIcon />}
                      {pipelineActive ? 'Pipeline Running...' : 'Execute Daily Workflow'}
                    </span>
                  </button>
                </div>

                <div className="relative pl-8">
                  <div className="absolute left-[39px] top-6 bottom-6 w-0.5 bg-gray-800 -z-10"></div>
                  <div 
                    className="absolute left-[39px] top-6 w-0.5 bg-primary transition-all duration-300 ease-linear -z-10"
                    style={{ height: `${(steps.filter(s => s.status === 'completed').length / Math.max(1, steps.length - 1)) * 100}%` }}
                  ></div>

                  <div className="space-y-6">
                    {steps.map((step, index) => (
                      <div key={step.id} className="flex items-center gap-6">
                        <div className={`
                          w-12 h-12 min-w-[3rem] rounded-full flex items-center justify-center border-2 z-10 bg-[#0A0A0F] transition-colors duration-500
                          ${step.status === 'completed' ? 'border-primary text-primary shadow-[0_0_10px_rgba(0,255,170,0.3)] bg-primary/10' : 
                            step.status === 'processing' ? 'border-secondary text-secondary animate-pulse' : 
                            'border-gray-700 text-gray-600'}
                        `}>
                          {step.status === 'completed' ? <Check size={20} /> : 
                           step.status === 'processing' ? <Loader2 size={20} className="animate-spin" /> : 
                           getIconForStep(index)}
                        </div>
                        <div className={`flex-1 p-4 rounded-xl border transition-all duration-500 ${
                          step.status === 'processing' ? 'bg-secondary/5 border-secondary/30' : 
                          step.status === 'completed' ? 'bg-primary/5 border-primary/20' : 
                          'bg-black/20 border-white/5'
                        }`}>
                          <div className="flex justify-between items-center">
                            <h3 className={`font-semibold ${step.status === 'completed' ? 'text-primary' : 'text-gray-200'}`}>{step.name}</h3>
                            {step.status === 'completed' && <span className="text-xs text-primary font-mono bg-primary/10 px-2 py-1 rounded">DONE</span>}
                          </div>
                          <p className="text-sm text-gray-500 mt-1">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        )}

        {/* SHORTS STUDIO VIEW */}
        {activeTab === 'shorts' && (
          <div className="h-full flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Editor Panel */}
            <div className="flex-1 p-8 overflow-y-auto border-r border-white/5">
              <div className="space-y-8">
                
                {/* 1. Beat Selection */}
                <section>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs">1</span>
                    Select Track
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {MOCK_AVAILABLE_BEATS.map(beat => (
                      <div 
                        key={beat.id}
                        onClick={() => setSelectedBeat(beat)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center
                          ${selectedBeat.id === beat.id 
                            ? 'bg-secondary/10 border-secondary' 
                            : 'bg-black/20 border-white/5 hover:bg-white/5'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedBeat.id === beat.id ? 'bg-secondary text-white' : 'bg-white/10 text-gray-400'}`}>
                            <FileAudio size={14} />
                          </div>
                          <div>
                             <p className="font-medium text-white">{beat.name}</p>
                             <p className="text-xs text-gray-500">{beat.genre}</p>
                          </div>
                        </div>
                        {selectedBeat.id === beat.id && <Check size={16} className="text-secondary" />}
                      </div>
                    ))}
                  </div>
                </section>

                {/* 2. Visual Style */}
                <section>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs">2</span>
                    Visual Style
                  </h3>
                  <div className="flex gap-4">
                    {[
                      { id: 'neon', label: 'Neon Pulse', color: 'bg-primary' },
                      { id: 'bw', label: 'Clean B&W', color: 'bg-gray-200' },
                      { id: 'vhs', label: 'Retro VHS', color: 'bg-purple-500' }
                    ].map(style => (
                      <button
                        key={style.id}
                        onClick={() => setVisualStyle(style.id as any)}
                        className={`flex-1 py-6 rounded-xl border transition-all relative overflow-hidden group
                          ${visualStyle === style.id ? 'border-white ring-1 ring-white/50' : 'border-white/10 opacity-60 hover:opacity-100'}
                        `}
                      >
                        <div className={`absolute inset-0 opacity-20 ${style.color}`}></div>
                        <span className="relative z-10 font-bold uppercase tracking-wider text-sm">{style.label}</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* 3. AI Content */}
                <section>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-xs">3</span>
                      Content & Schedule
                    </h3>
                    <button 
                      onClick={handleAiAutoFill}
                      disabled={isGeneratingMeta}
                      className="text-xs flex items-center gap-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white px-3 py-1.5 rounded-full transition-all"
                    >
                      {isGeneratingMeta ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />}
                      Auto-Fill with AI
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Video Title</label>
                      <input 
                        type="text" 
                        value={metadata.title}
                        onChange={(e) => setMetadata({...metadata, title: e.target.value})}
                        placeholder="Waiting for AI..."
                        className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-sm focus:border-secondary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Description</label>
                      <textarea 
                        rows={3}
                        value={metadata.description}
                        onChange={(e) => setMetadata({...metadata, description: e.target.value})}
                        placeholder="Generated description will appear here..."
                        className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-sm focus:border-secondary focus:outline-none resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Scheduled Time</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 text-gray-500 w-4 h-4" />
                        <input 
                          type="datetime-local" 
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                          className="w-full bg-black/30 border border-white/10 rounded-lg p-3 pl-10 text-sm focus:border-secondary focus:outline-none text-gray-300"
                        />
                      </div>
                    </div>
                  </div>
                </section>
                
                {uploadStatus === 'scheduled' ? (
                  <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-xl text-green-400 text-center flex flex-col items-center gap-2">
                    <Check size={24} />
                    <span className="font-bold">Short Scheduled Successfully!</span>
                    <span className="text-sm opacity-80">Syncing to cloud...</span>
                  </div>
                ) : (
                  <button 
                    onClick={handleScheduleShort}
                    disabled={uploadStatus === 'uploading' || !metadata.title}
                    className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                     {uploadStatus === 'uploading' ? (
                       <>
                        <Loader2 className="animate-spin" /> Rendering & Uploading...
                       </>
                     ) : (
                       <>
                        <Youtube className="text-red-600" /> Generate & Schedule Short
                       </>
                     )}
                  </button>
                )}
              </div>
            </div>

            {/* Preview Panel */}
            <div className="w-full md:w-[400px] bg-black/40 border-l border-white/5 p-8 flex flex-col items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
              <h3 className="text-gray-500 text-sm mb-4 flex items-center gap-2"><Smartphone size={14} /> Live Preview</h3>
              
              {/* Phone Mockup */}
              <div className="w-[280px] h-[580px] bg-black rounded-[3rem] border-8 border-gray-800 shadow-2xl relative overflow-hidden ring-1 ring-white/10">
                
                {/* Dynamic Content Layer */}
                <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500
                  ${visualStyle === 'neon' ? 'bg-gradient-to-br from-indigo-900 via-purple-900 to-black' : 
                    visualStyle === 'bw' ? 'bg-zinc-900 grayscale' : 
                    'bg-[#2c1a1a] sepia contrast-125'}
                `}>
                   {/* Visualizer Simulation */}
                   <div className="flex gap-1 items-end h-32 mb-10">
                      {[...Array(8)].map((_,i) => (
                        <div key={i} className={`w-3 rounded-t-md animate-pulse ${visualStyle === 'neon' ? 'bg-primary' : 'bg-white'}`} style={{ height: `${30 + Math.random() * 70}%`, animationDelay: `${i * 0.1}s` }}></div>
                      ))}
                   </div>

                   {/* VHS Effect Overlay */}
                   {visualStyle === 'vhs' && (
                     <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%]"></div>
                   )}

                </div>

                {/* UI Overlay */}
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-4 bg-gradient-to-b from-transparent via-transparent to-black/90">
                  <div className="mt-8 flex justify-end">
                     <div className="bg-black/50 p-2 rounded-full backdrop-blur-md">
                       <Share2 size={20} className="text-white" />
                     </div>
                  </div>

                  <div className="mb-12 space-y-3">
                    <div className="flex items-center gap-2">
                       <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-white text-xs border border-white">B</div>
                       <span className="font-bold text-sm text-white">Blakes Beats</span>
                       <button className="bg-white text-black text-[10px] font-bold px-2 py-1 rounded-full">Subscribe</button>
                    </div>
                    <p className="text-white text-sm font-medium leading-tight line-clamp-2">
                      {metadata.title || "Your Viral Title Here 🔥 #Beats"}
                    </p>
                    <div className="flex items-center gap-2">
                       <div className="bg-white/20 px-2 py-1 rounded text-[10px] text-white backdrop-blur-md flex items-center gap-1">
                          <Music size={10} /> {selectedBeat.name}
                       </div>
                    </div>
                  </div>
                </div>

                {/* Side Actions Simulation */}
                <div className="absolute right-2 bottom-24 z-30 flex flex-col gap-4 items-center">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                       <div className="w-5 h-5 bg-white/50 rounded-full"></div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* STATIC VIDEO MAKER (TunesToTube style) */}
        {activeTab === 'audio2video' && (
          <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
             {a2vStatus === 'complete' ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
                   <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mb-4 animate-bounce">
                     <Check size={48} />
                   </div>
                   <h2 className="text-3xl font-bold text-white">Upload Complete!</h2>
                   <p className="text-gray-400 max-w-md">Your video has been rendered and uploaded to YouTube successfully.</p>
                   
                   <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10 w-full max-w-lg">
                      <div className="w-20 h-12 bg-gray-800 rounded flex items-center justify-center flex-shrink-0">
                         <img src={a2vImagePreview || ''} alt="Thumb" className="w-full h-full object-cover rounded opacity-50" />
                      </div>
                      <div className="text-left flex-1 min-w-0">
                         <p className="font-bold truncate text-white">{a2vMeta.title}</p>
                         <p className="text-xs text-blue-400">youtu.be/xJd9sA7k</p>
                      </div>
                      <a href="#" className="p-2 hover:bg-white/10 rounded-full text-gray-400"><Share2 size={18} /></a>
                   </div>

                   <button 
                     onClick={resetA2v}
                     className="bg-brandRed text-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all"
                   >
                     Upload Another
                   </button>
                </div>
             ) : a2vStatus === 'encoding' || a2vStatus === 'uploading' ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-8">
                   <div className="text-center space-y-2">
                      <h2 className="text-2xl font-bold text-white animate-pulse">
                        {a2vStatus === 'encoding' ? 'Rendering Video...' : 'Uploading to YouTube...'}
                      </h2>
                      <p className="text-gray-500 font-mono text-sm">
                        {a2vStatus === 'encoding' ? 'FFmpeg processing: Merging Audio + Image' : 'Transferring data to YouTube Studio'}
                      </p>
                   </div>
                   
                   <div className="w-full max-w-md bg-white/5 rounded-full h-4 overflow-hidden border border-white/10">
                      <div 
                         className={`h-full transition-all duration-200 ease-out ${a2vStatus === 'encoding' ? 'bg-secondary' : 'bg-brandRed'}`}
                         style={{ width: `${a2vProgress}%` }}
                      ></div>
                   </div>

                   <div className="grid grid-cols-2 gap-8 mt-8">
                      <div className="flex flex-col items-center gap-2 opacity-50">
                         <Film size={32} className={a2vStatus === 'encoding' ? 'text-secondary' : 'text-gray-600'} />
                         <span className="text-xs uppercase tracking-widest">Rendering</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 opacity-50">
                         <UploadCloud size={32} className={a2vStatus === 'uploading' ? 'text-brandRed' : 'text-gray-600'} />
                         <span className="text-xs uppercase tracking-widest">Uploading</span>
                      </div>
                   </div>
                </div>
             ) : (
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
                   {/* Left Col: Uploads */}
                   <div className="p-8 border-r border-white/5 space-y-8 overflow-y-auto">
                      <div className="space-y-4">
                         <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-brandRed/20 text-brandRed flex items-center justify-center text-xs border border-brandRed/30">1</span>
                            Upload Audio (MP3/WAV)
                         </h3>
                         <div className={`
                            border-2 border-dashed rounded-2xl p-8 text-center transition-all relative group
                            ${a2vAudio ? 'border-green-500/50 bg-green-500/5' : 'border-white/10 bg-black/20 hover:border-brandRed/50'}
                         `}>
                            <input type="file" accept="audio/*" onChange={handleA2vAudioUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                            {a2vAudio ? (
                               <div className="flex flex-col items-center gap-2">
                                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-black">
                                     <Music size={24} />
                                  </div>
                                  <p className="font-bold text-white">{a2vAudio.name}</p>
                                  <p className="text-xs text-green-400">{(a2vAudio.size / 1024 / 1024).toFixed(2)} MB</p>
                                  <button onClick={(e) => {e.preventDefault(); setA2vAudio(null);}} className="absolute top-2 right-2 p-1 hover:bg-white/10 rounded z-20"><X size={16}/></button>
                               </div>
                            ) : (
                               <div className="flex flex-col items-center gap-2 text-gray-500 group-hover:text-gray-300">
                                  <UploadCloud size={32} />
                                  <p className="text-sm">Drag audio file here</p>
                                </div>
                            )}
                         </div>
                      </div>

                      <div className="space-y-4">
                         <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-brandRed/20 text-brandRed flex items-center justify-center text-xs border border-brandRed/30">2</span>
                            Upload Background (1920x1080)
                         </h3>
                         <div className={`
                            border-2 border-dashed rounded-2xl p-8 text-center transition-all relative group h-48 flex items-center justify-center
                            ${a2vImage ? 'border-green-500/50 p-0 overflow-hidden' : 'border-white/10 bg-black/20 hover:border-brandRed/50'}
                         `}>
                            <input type="file" accept="image/*" onChange={handleA2vImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                            {a2vImagePreview ? (
                               <div className="w-full h-full relative">
                                  <img src={a2vImagePreview} alt="Preview" className="w-full h-full object-cover" />
                                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                     <p className="font-bold text-white">Click to Change</p>
                                  </div>
                               </div>
                            ) : (
                               <div className="flex flex-col items-center gap-2 text-gray-500 group-hover:text-gray-300">
                                  <ImageIcon size={32} />
                                  <p className="text-sm">Drag image file here</p>
                               </div>
                            )}
                         </div>
                      </div>
                   </div>

                   {/* Right Col: Metadata */}
                   <div className="p-8 bg-black/20 flex flex-col">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-brandRed/20 text-brandRed flex items-center justify-center text-xs border border-brandRed/30">3</span>
                            Video Details
                        </h3>
                        {isGeneratingMeta && <span className="text-xs text-brandRed animate-pulse flex items-center gap-1"><Wand2 size={12}/> AI Generating...</span>}
                      </div>

                      <div className="space-y-4 flex-1">
                         <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">YouTube Title</label>
                            <input 
                              value={a2vMeta.title}
                              onChange={e => setA2vMeta({...a2vMeta, title: e.target.value})}
                              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-brandRed focus:outline-none"
                              placeholder="Beat Name (Official Audio)"
                            />
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label>
                            <textarea 
                              rows={5}
                              value={a2vMeta.description}
                              onChange={e => setA2vMeta({...a2vMeta, description: e.target.value})}
                              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-brandRed focus:outline-none resize-none text-sm"
                              placeholder="Purchase link, social media, etc."
                            />
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tags (Comma Separated)</label>
                            <input 
                              value={a2vMeta.tags}
                              onChange={e => setA2vMeta({...a2vMeta, tags: e.target.value})}
                              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-brandRed focus:outline-none text-sm"
                              placeholder="trap, beat, instrumental..."
                            />
                         </div>
                         <div>
                             <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Privacy</label>
                             <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                   <input type="radio" name="privacy" checked={a2vMeta.privacy === 'public'} onChange={() => setA2vMeta({...a2vMeta, privacy: 'public'})} className="accent-brandRed" />
                                   <span className="text-sm text-gray-300">Public</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                   <input type="radio" name="privacy" checked={a2vMeta.privacy === 'unlisted'} onChange={() => setA2vMeta({...a2vMeta, privacy: 'unlisted'})} className="accent-brandRed" />
                                   <span className="text-sm text-gray-300">Unlisted</span>
                                </label>
                             </div>
                         </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/5">
                         <button 
                           onClick={startA2vProcess}
                           disabled={!a2vAudio || !a2vImage || !a2vMeta.title}
                           className="w-full py-4 bg-brandRed text-white font-bold rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,0,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                         >
                            <Youtube size={20} /> Create Video & Upload
                         </button>
                      </div>
                   </div>
                </div>
             )}
          </div>
        )}

      </div>
    </div>
  );
};

const getIconForStep = (index: number) => {
  switch (index) {
    case 0: return <FileAudio size={20} />;
    case 1: return <HardDrive size={20} />;
    case 2: return <Youtube size={20} />;
    case 3: return <Youtube size={20} />;
    case 4: return <HardDrive size={20} />;
    case 5: return <Share2 size={20} />;
    default: return <Check size={20} />;
  }
};

const ZapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

export default WorkflowEngine;