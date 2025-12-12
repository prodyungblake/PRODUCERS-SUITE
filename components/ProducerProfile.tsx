import React, { useState, useRef } from 'react';
import { Award, Disc, Instagram, Globe, Twitter, Share2, TrendingUp, Music, Crown, Link as LinkIcon, Upload, CheckCircle, Users, UserMinus, Plus } from 'lucide-react';
import { MOCK_CREDITS } from '../constants';
import { TrackCredit, UserProfile } from '../types';

interface ProducerProfileProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

const ProducerProfile: React.FC<ProducerProfileProps> = ({ user, onUpdateUser }) => {
  const [tracks, setTracks] = useState<TrackCredit[]>(MOCK_CREDITS);
  const [showAddForm, setShowAddForm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [newTrack, setNewTrack] = useState({ title: '', artist: '', role: 'Producer', link: '', streams: '' });

  // Filter only verified tracks (those with links)
  const verifiedTracks = tracks.filter(t => t.verificationLink && t.verificationLink.length > 0);
  const totalStreams = verifiedTracks.reduce((acc, curr) => acc + curr.streams, 0);

  // Milestone Definitions
  const tiers = [
    { id: 'diamond', threshold: 10000000, label: 'Diamond Club', subLabel: '10M+ Streams', color: 'from-purple-500 to-indigo-600', icon: <Crown size={16} /> },
    { id: 'platinum', threshold: 1000000, label: 'Platinum Club', subLabel: '1M+ Streams', color: 'from-cyan-400 to-blue-500', icon: <Disc size={16} /> },
    { id: 'gold', threshold: 500000, label: 'Gold Club', subLabel: '500k+ Streams', color: 'from-yellow-300 to-yellow-500', icon: <Award size={16} /> },
    { id: 'silver', threshold: 100000, label: 'Silver Club', subLabel: '100k+ Streams', color: 'from-gray-300 to-gray-400', icon: <TrendingUp size={16} /> },
    { id: 'bronze', threshold: 10000, label: 'Bronze Club', subLabel: '10k+ Streams', color: 'from-orange-700 to-orange-500', icon: <Music size={16} /> },
  ];

  const handleProfilePicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      onUpdateUser({ ...user, avatar: url });
    }
  };

  const toggleInstagram = () => {
    // Simulate linking
    if (!user.instagramConnected) {
      onUpdateUser({
        ...user,
        instagramConnected: true,
        instagramStats: { followers: 1240, unfollowers: 12, engagement: '5.2%' }
      });
    } else {
      onUpdateUser({ ...user, instagramConnected: false, instagramStats: undefined });
    }
  };

  const handleAddTrack = () => {
    if (!newTrack.title || !newTrack.link) return;
    const streamCount = parseInt(newTrack.streams.replace(/,/g, '')) || 0;
    
    const track: TrackCredit = {
      id: Math.random().toString(),
      title: newTrack.title,
      artist: newTrack.artist,
      role: newTrack.role,
      streams: streamCount,
      releaseDate: new Date().toLocaleDateString(),
      verificationLink: newTrack.link
    };

    setTracks([track, ...tracks]);
    setShowAddForm(false);
    setNewTrack({ title: '', artist: '', role: 'Producer', link: '', streams: '' });
  };

  // Group tracks by highest milestone achieved
  const groupedTracks = tiers.map(tier => {
    // Find tracks that qualify for this tier but NOT the tier above it
    const upperTier = tiers.find(t => t.threshold > tier.threshold && t.threshold < (tiers.find(x => x.threshold > tier.threshold)?.threshold || Infinity));
    
    // Actually, simpler logic: Does the track meet this threshold?
    // We will render sections. A track can appear in the section of its highest achievement.
    
    // Sort logic: A track belongs to the highest tier it passes.
    const tracksInTier = verifiedTracks.filter(t => {
      const meetsThis = t.streams >= tier.threshold;
      const meetsHigher = tiers.some(higher => higher.threshold > tier.threshold && t.streams >= higher.threshold);
      return meetsThis && !meetsHigher;
    });

    return { tier, tracks: tracksInTier };
  }).filter(group => group.tracks.length > 0); // Only show achieved milestones

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* 1. THE PLAQUE (Profile Header) */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0A0A0F] shadow-2xl">
        {/* Abstract Metallic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900 z-0"></div>
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent z-0"></div>
        
        <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-8">
            
            {/* Profile Picture Upload */}
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleProfilePicUpload} 
                />
                <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-gray-800 to-black p-1 shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden relative">
                    <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="w-full h-full rounded-full object-cover group-hover:opacity-50 transition-all duration-300"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Upload className="text-white" />
                    </div>
                </div>
                {/* Rotating ring effect */}
                <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-[spin_10s_linear_infinite] pointer-events-none"></div>
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
                <div className="space-y-1">
                    <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 tracking-tighter uppercase">
                        {user.name}
                    </h1>
                    <p className="text-xl text-primary font-medium tracking-widest">{user.handle}</p>
                </div>
                
                <p className="text-gray-400 max-w-lg mx-auto md:mx-0 font-light leading-relaxed">
                   {user.bio}
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                    <button 
                      onClick={toggleInstagram}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors text-sm font-medium ${user.instagramConnected ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                    >
                      <Instagram size={16} /> {user.instagramConnected ? 'Instagram Linked' : 'Link Instagram'}
                    </button>
                    {user.instagramConnected && (
                      <div className="flex gap-4 text-xs font-mono bg-black/40 px-3 py-2 rounded-lg border border-white/5">
                        <span className="flex items-center gap-1 text-gray-300"><Users size={12}/> {user.instagramStats?.followers.toLocaleString()}</span>
                        <span className="flex items-center gap-1 text-red-400"><UserMinus size={12}/> -{user.instagramStats?.unfollowers} lost</span>
                      </div>
                    )}
                </div>
            </div>

            {/* Total Streams Counter */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center min-w-[200px] shadow-inner">
                <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Verified Streams</p>
                <div className="text-4xl font-black text-white tabular-nums tracking-tight">
                    {(totalStreams / 1000000).toFixed(1)}M
                </div>
                <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent mt-4 opacity-50"></div>
                <p className="text-[10px] text-gray-500 mt-2">Only counting verified links</p>
            </div>
        </div>
      </div>

      {/* 2. CATEGORIZED MILESTONES (The "Trophy Case") */}
      {groupedTracks.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="text-yellow-500" /> Milestone Collections
          </h3>
          
          <div className="grid gap-6">
            {groupedTracks.map((group) => (
              <div key={group.tier.id} className="bg-card rounded-xl border border-white/5 overflow-hidden">
                {/* Milestone Header */}
                <div className={`p-4 bg-gradient-to-r ${group.tier.color} relative overflow-hidden`}>
                   <div className="absolute inset-0 bg-black/20"></div>
                   <div className="relative z-10 flex items-center gap-3">
                      <div className="p-2 bg-white/20 rounded-full backdrop-blur-md shadow-lg">
                        {group.tier.icon}
                      </div>
                      <div>
                        <h4 className="font-black text-white uppercase tracking-wider text-lg">{group.tier.label}</h4>
                        <p className="text-white/80 text-xs font-mono">{group.tier.subLabel}</p>
                      </div>
                   </div>
                </div>

                {/* Songs in this tier */}
                <div className="divide-y divide-white/5">
                  {group.tracks.map(track => (
                    <div key={track.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center text-gray-500">
                           <Music size={16} />
                         </div>
                         <div>
                           <div className="font-bold text-white">{track.title}</div>
                           <div className="text-xs text-gray-400">{track.artist}</div>
                         </div>
                      </div>
                      <div className="flex items-center gap-6">
                         <div className="text-right">
                           <div className="font-mono text-sm text-white">{track.streams.toLocaleString()}</div>
                           <div className="text-[10px] text-gray-500">Verified Streams</div>
                         </div>
                         <a 
                           href={track.verificationLink} 
                           target="_blank" 
                           rel="noreferrer"
                           className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-green-400 hover:bg-green-500/10 transition-all tooltip"
                           title="Verified Link"
                         >
                           <LinkIcon size={14} />
                         </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. CLAIM CREDITS FORM */}
      <div className="bg-card rounded-2xl border border-white/5 p-6">
        <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-lg text-white">Claim Credits</h3>
              <p className="text-sm text-gray-400">Add songs with proof of production to boost your stats.</p>
            </div>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className="bg-primary text-black font-bold px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-opacity-90 transition-all"
            >
              {showAddForm ? 'Cancel' : <><Plus size={16} /> Add Credit</>}
            </button>
        </div>

        {showAddForm && (
          <div className="bg-black/40 rounded-xl p-6 border border-white/10 animate-in slide-in-from-top-2 mb-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input 
                  placeholder="Track Title" 
                  value={newTrack.title}
                  onChange={e => setNewTrack({...newTrack, title: e.target.value})}
                  className="bg-black/30 border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                />
                <input 
                  placeholder="Artist Name" 
                  value={newTrack.artist}
                  onChange={e => setNewTrack({...newTrack, artist: e.target.value})}
                  className="bg-black/30 border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                />
                <input 
                  placeholder="Role (e.g. Producer)" 
                  value={newTrack.role}
                  onChange={e => setNewTrack({...newTrack, role: e.target.value})}
                  className="bg-black/30 border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                />
                <input 
                  placeholder="Total Streams (Numeric)" 
                  value={newTrack.streams}
                  onChange={e => setNewTrack({...newTrack, streams: e.target.value})}
                  className="bg-black/30 border border-white/10 rounded p-3 text-white focus:border-primary focus:outline-none"
                />
             </div>
             <div className="mb-4">
                <input 
                  placeholder="Verification Link (Spotify, Apple Music, etc.) - REQUIRED" 
                  value={newTrack.link}
                  onChange={e => setNewTrack({...newTrack, link: e.target.value})}
                  className="w-full bg-black/30 border border-red-500/30 rounded p-3 text-white focus:border-red-500 focus:outline-none"
                />
                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                   <CheckCircle size={10} className="text-green-500" /> Only verifiable links will be counted towards milestones.
                </p>
             </div>
             <button 
               onClick={handleAddTrack}
               className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-lg transition-all"
             >
               Submit for Verification
             </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default ProducerProfile;