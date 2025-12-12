import React, { useState } from 'react';
import { Upload, Music, Tag, Play, CheckCircle, Clock } from 'lucide-react';
import { BeatMetadata } from '../types';
import { analyzeAudioMetadata } from '../services/geminiService';

interface BeatManagerProps {
  beats: BeatMetadata[];
  onAddBeats: (beats: BeatMetadata[]) => void;
}

const BeatManager: React.FC<BeatManagerProps> = ({ beats, onAddBeats }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    setIsAnalyzing(true);
    const newBeats: BeatMetadata[] = [];

    // Simulate processing loop
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      // In a real app, we'd read the file buffer here.
      
      const analysis = await analyzeAudioMetadata(file.name, "3:00");
      
      newBeats.push({
        id: Math.random().toString(36).substr(2, 9),
        filename: file.name,
        genre: analysis?.genre || 'Unknown',
        bpm: analysis?.bpm || 120,
        key: analysis?.key || 'C Maj',
        mood: analysis?.mood || 'chill',
        uploadedAt: new Date().toLocaleDateString(),
        tags: analysis?.tags || ['beat', 'instrumental'],
      });
    }

    onAddBeats(newBeats);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Music className="text-primary" /> Beat Library
        </h2>
        <div className="relative group">
          <input 
            type="file" 
            multiple 
            accept="audio/*" 
            onChange={handleFileUpload} 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <button className={`bg-primary text-black font-bold py-2 px-6 rounded-lg hover:bg-opacity-90 transition-all shadow-[0_0_15px_rgba(0,255,170,0.4)] flex items-center gap-2 ${isAnalyzing ? 'animate-pulse' : ''}`}>
            {isAnalyzing ? <Clock className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {isAnalyzing ? 'AI Analyzing...' : 'Batch Upload'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {beats.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-xl border border-white/5 text-gray-400">
            <Upload className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Drag & Drop beats here to auto-tag with AI</p>
          </div>
        ) : (
          beats.map((beat) => (
            <div key={beat.id} className="bg-card p-4 rounded-xl border border-white/5 hover:border-primary/30 transition-all flex flex-col md:flex-row items-center justify-between gap-4 group">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 ml-1" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{beat.filename}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                    <span className="flex items-center gap-1"><Music size={12} /> {beat.genre}</span>
                    <span className="text-primary">•</span>
                    <span>{beat.bpm} BPM</span>
                    <span className="text-primary">•</span>
                    <span>{beat.key}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 justify-end w-full md:w-auto">
                {beat.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 flex items-center gap-1">
                    <Tag size={10} /> {tag}
                  </span>
                ))}
                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                  ${beat.mood === 'aggressive' ? 'bg-red-500/20 text-red-400' : 
                    beat.mood === 'chill' ? 'bg-blue-500/20 text-blue-400' : 
                    beat.mood === 'emotional' ? 'bg-secondary/20 text-secondary' : 
                    'bg-yellow-500/20 text-yellow-400'}`}>
                  {beat.mood}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BeatManager;