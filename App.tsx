import React, { useState } from 'react';
import { LayoutDashboard, Music, BarChart2, Zap, Settings as SettingsIcon, Menu, X, Disc, Radio, Award, LogOut } from 'lucide-react';
import { AppView, UserProfile, BeatMetadata } from './types';
import BeatManager from './components/BeatManager';
import CompetitorTracker from './components/CompetitorTracker';
import WorkflowEngine from './components/WorkflowEngine';
import PlacementMonitor from './components/PlacementMonitor';
import ProducerProfile from './components/ProducerProfile';
import Settings from './components/Settings';
import LoginScreen from './components/LoginScreen';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  
  // Shared State
  const [beats, setBeats] = useState<BeatMetadata[]>([]);

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setCurrentUser(updatedUser);
  };

  const handleAddBeats = (newBeats: BeatMetadata[]) => {
    setBeats(prev => [...newBeats, ...prev]);
  };

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case AppView.BEAT_MANAGER:
        return <BeatManager beats={beats} onAddBeats={handleAddBeats} />;
      case AppView.COMPETITOR_ANALYTICS:
        return <CompetitorTracker />;
      case AppView.WORKFLOW:
        return <WorkflowEngine />;
      case AppView.PLACEMENT_MONITOR:
        return <PlacementMonitor onAddBeats={handleAddBeats} />;
      case AppView.PRODUCER_PROFILE:
        return <ProducerProfile user={currentUser} onUpdateUser={handleUpdateUser} />;
      case AppView.SETTINGS:
        return <Settings />;
      case AppView.DASHBOARD:
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
            <div className="col-span-1 md:col-span-2 bg-gradient-to-r from-red-900/40 to-black p-8 rounded-2xl border border-red-500/20 relative overflow-hidden">
               <div className="relative z-10">
                 <h1 className="text-4xl font-bold text-white mb-2 font-sans tracking-tight">Welcome back, {currentUser.name}</h1>
                 <p className="text-gray-300">Daily stats ready. 3 beats analyzed, 1 trending opportunity found.</p>
                 <button 
                  onClick={() => setCurrentView(AppView.WORKFLOW)}
                  className="mt-6 bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,0,0,0.4)]"
                >
                  Start Daily Pipeline
                 </button>
               </div>
               <Disc className="absolute -right-10 -bottom-10 w-64 h-64 text-red-500/10 animate-spin-slow" />
            </div>

            <div 
              onClick={() => setCurrentView(AppView.BEAT_MANAGER)}
              className="bg-card p-6 rounded-xl border border-white/5 hover:border-red-500/50 cursor-pointer transition-all group"
            >
              <Music className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white">Beat Library</h3>
              <p className="text-gray-400 text-sm mt-2">
                {beats.length > 0 ? `${beats.length} tracks in library` : 'Manage uploads, auto-tagging, and metadata.'}
              </p>
            </div>

            <div 
              onClick={() => setCurrentView(AppView.COMPETITOR_ANALYTICS)}
              className="bg-card p-6 rounded-xl border border-white/5 hover:border-secondary/50 cursor-pointer transition-all group"
            >
              <BarChart2 className="w-8 h-8 text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white">Competitor Intel</h3>
              <p className="text-gray-400 text-sm mt-2">Track upload times and trending tags.</p>
            </div>
            
            <div 
              onClick={() => setCurrentView(AppView.PLACEMENT_MONITOR)}
              className="bg-card p-6 rounded-xl border border-white/5 hover:border-brandRed/50 cursor-pointer transition-all group"
            >
              <Radio className="w-8 h-8 text-brandRed mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white">Placement Monitor</h3>
              <p className="text-gray-400 text-sm mt-2">Track placements on Spotify & Apple Music.</p>
            </div>

            <div 
              onClick={() => setCurrentView(AppView.PRODUCER_PROFILE)}
              className="bg-card p-6 rounded-xl border border-white/5 hover:border-yellow-500/50 cursor-pointer transition-all group md:col-span-2 lg:col-span-1"
            >
              <Award className="w-8 h-8 text-yellow-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white">Credits & Awards</h3>
              <p className="text-gray-400 text-sm mt-2">View your producer plaque and total streams.</p>
            </div>
          </div>
        );
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView; icon: any; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
        currentView === view 
          ? 'bg-gradient-to-r from-red-600/20 to-transparent text-red-500 border-l-2 border-red-500' 
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={20} />
      <span className={!sidebarOpen ? 'hidden' : ''}>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-background text-white flex overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-[#0D0D12] border-r border-white/5 transition-all duration-300 flex flex-col fixed md:relative z-20 h-full`}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={`font-black text-xl tracking-tighter text-white flex flex-col ${!sidebarOpen && 'hidden'}`}>
             <span className="text-red-600 text-2xl" style={{ fontFamily: 'cursive' }}>{currentUser.name.split(' ')[0]}</span>
             <span className="text-[10px] tracking-widest text-gray-500 -mt-1 uppercase">Producer Suite</span>
          </div>
           {/* Mobile toggle only visible on dashboard logic usually, simplifying for this view */}
           <div className={`md:hidden ${!sidebarOpen && 'block'}`}>
             <Zap size={24} className="text-red-500" />
           </div>
        </div>

        {/* User Mini Profile in Sidebar */}
        {sidebarOpen && (
          <div className="px-6 mb-4">
             <div className="bg-white/5 rounded-xl p-3 flex items-center gap-3 border border-white/5">
                <img src={currentUser.avatar} alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
                <div className="overflow-hidden">
                   <p className="text-sm font-bold truncate">{currentUser.name}</p>
                   <p className="text-xs text-gray-500 truncate">{currentUser.handle}</p>
                </div>
             </div>
          </div>
        )}

        <nav className="flex-1 px-3 space-y-2 mt-4">
          <NavItem view={AppView.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
          <NavItem view={AppView.BEAT_MANAGER} icon={Music} label="Beat Manager" />
          <NavItem view={AppView.COMPETITOR_ANALYTICS} icon={BarChart2} label="Analytics" />
          <NavItem view={AppView.WORKFLOW} icon={Zap} label="Workflows" />
          <NavItem view={AppView.PLACEMENT_MONITOR} icon={Radio} label="Placement Monitor" />
          <NavItem view={AppView.PRODUCER_PROFILE} icon={Award} label="Credits & Awards" />
          <div className="pt-8 mt-8 border-t border-white/5">
             <NavItem view={AppView.SETTINGS} icon={SettingsIcon} label="Settings" />
          </div>
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          <button 
            onClick={handleLogout}
            className={`w-full flex items-center gap-4 px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all ${!sidebarOpen && 'justify-center'}`}
          >
             <LogOut size={20} />
             <span className={!sidebarOpen ? 'hidden' : ''}>Switch Account</span>
          </button>
          
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/5 rounded-lg text-gray-400 transition-colors w-full flex justify-center"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-white/5 px-8 py-4 flex justify-between items-center">
          <h2 className="text-lg font-medium text-gray-200">
            {currentView === AppView.DASHBOARD ? 'Overview' : 
             currentView.replace('_', ' ').replace('PRODUCER', '')}
          </h2>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs text-green-500 font-mono">SYSTEM ONLINE</span>
          </div>
        </header>

        <div className="p-8 pb-20 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;