import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, TrendingUp, AlertTriangle, Eye, Zap } from 'lucide-react';
import { MOCK_COMPETITORS, MOCK_VIDEO_METRICS } from '../constants';
import { getCompetitorStrategy } from '../services/geminiService';

const CompetitorTracker: React.FC = () => {
  const [strategy, setStrategy] = useState<string>('Analyzing market data...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStrategy = async () => {
      // Simulate API delay
      setTimeout(async () => {
        const result = await getCompetitorStrategy(MOCK_COMPETITORS[0]);
        setStrategy(result);
        setLoading(false);
      }, 1000);
    };
    fetchStrategy();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <Zap className="text-secondary" /> Competitor Analytics
          </h2>
          <p className="text-gray-400">Tracking {MOCK_COMPETITORS.length} priority channels</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-card p-6 rounded-xl border border-white/5">
          <h3 className="text-lg font-semibold mb-6">Views Performance (Last 30 Days)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_VIDEO_METRICS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="uploadDate" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#121218', border: '1px solid #333' }}
                  itemStyle={{ color: '#00FFAA' }}
                />
                <Line type="monotone" dataKey="views" stroke="#00FFAA" strokeWidth={3} dot={{r: 4, fill:'#00FFAA'}} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="bg-gradient-to-br from-card to-[#1a1a24] p-6 rounded-xl border border-secondary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-[50px] rounded-full"></div>
          <h3 className="text-lg font-semibold mb-4 text-secondary flex items-center gap-2">
            <Zap className="w-5 h-5 fill-current" /> AI Strategy
          </h3>
          
          {loading ? (
             <div className="animate-pulse space-y-3">
               <div className="h-4 bg-white/10 rounded w-3/4"></div>
               <div className="h-4 bg-white/10 rounded w-full"></div>
               <div className="h-4 bg-white/10 rounded w-5/6"></div>
             </div>
          ) : (
            <div className="text-sm leading-relaxed text-gray-200">
              {strategy.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-white/10">
            <h4 className="text-xs font-bold uppercase text-gray-500 mb-3">Trending Tags Detected</h4>
            <div className="flex flex-wrap gap-2">
              {['#DarkTrap', '#DrakeTypeBeat', '#GuitarSample'].map(tag => (
                <span key={tag} className="text-xs bg-black/40 px-2 py-1 rounded text-primary border border-primary/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_COMPETITORS.map(comp => (
          <div key={comp.id} className="bg-card p-5 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-bold">{comp.channelName}</h4>
              <span className="text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded">Active</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400 flex items-center gap-2"><Users size={14}/> Subs</span>
                <span className="font-mono">{comp.subscribers.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400 flex items-center gap-2"><Eye size={14}/> Avg Views</span>
                <span className="font-mono">{comp.avgViews.toLocaleString()}</span>
              </div>
               <div className="flex justify-between text-sm">
                <span className="text-gray-400 flex items-center gap-2"><TrendingUp size={14}/> Engagement</span>
                <span className="font-mono text-primary">{comp.engagementRate}%</span>
              </div>
            </div>
            <div className="mt-4 text-xs text-gray-500 bg-white/5 p-2 rounded text-center">
              Best Upload Time: <span className="text-white">{comp.uploadSchedule}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompetitorTracker;