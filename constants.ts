import { CompetitorData, VideoMetric, PlacementMatch, TrackCredit, UserProfile } from './types';

export const MOCK_USERS: UserProfile[] = [
  {
    id: 'u1',
    name: 'Yung Blake',
    handle: '@prodyungblake',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&h=400&fit=crop',
    bio: 'Multi-platinum producer | Billboard charting | Crafting the future of sound.',
    instagramConnected: true,
    instagramStats: {
      followers: 12500,
      unfollowers: 42,
      engagement: '8.4%'
    }
  },
  {
    id: 'u2',
    name: 'Ghost Writer',
    handle: '@ghosttracks',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
    bio: 'Top secret melody maker.',
    instagramConnected: false
  }
];

export const MOCK_COMPETITORS: CompetitorData[] = [
  { id: '1', channelName: 'Metro Boomin Fan', subscribers: 125000, avgViews: 45000, engagementRate: 8.5, uploadSchedule: 'Tue, Fri 17:00' },
  { id: '2', channelName: 'Lofi Girl', subscribers: 12000000, avgViews: 150000, engagementRate: 4.2, uploadSchedule: 'Daily 24/7' },
  { id: '3', channelName: 'Type Beat Pro', subscribers: 5400, avgViews: 1200, engagementRate: 12.1, uploadSchedule: 'Mon, Thu 12:00' },
];

export const MOCK_VIDEO_METRICS: VideoMetric[] = [
  { title: 'Dark Trap Type Beat', views: 12000, uploadDate: '2023-10-01', performanceScore: 85 },
  { title: 'Chill Guitar Vibez', views: 8500, uploadDate: '2023-10-03', performanceScore: 72 },
  { title: 'Hard 808s Banger', views: 25000, uploadDate: '2023-10-05', performanceScore: 94 },
  { title: 'Sad Piano Instrumental', views: 18000, uploadDate: '2023-10-08', performanceScore: 88 },
  { title: 'Drake Style', views: 5000, uploadDate: '2023-10-12', performanceScore: 50 },
];

export const MOCK_PLACEMENTS: PlacementMatch[] = [
  { id: '1', beatName: 'Midnight Tokyo', artistName: 'Lil Uzi Vert', songTitle: 'Night Ride', platform: 'Spotify', detectedAt: '2023-10-24', streams: 1540000, status: 'Licensed' },
  { id: '2', beatName: 'Drill Sergeant', artistName: 'Unknown User_99', songTitle: 'Freestyle 4', platform: 'SoundCloud', detectedAt: '2023-10-25', streams: 450, status: 'Unclaimed' },
  { id: '3', beatName: 'Summer Vibes', artistName: 'Pop Star X', songTitle: 'Summer Luv', platform: 'Apple Music', detectedAt: '2023-10-22', streams: 89000, status: 'Licensed' },
];

export const MOCK_CREDITS: TrackCredit[] = [
  { id: '1', title: 'Night Ride', artist: 'Lil Uzi Vert', role: 'Producer', streams: 15400000, releaseDate: '2023-08-15', verificationLink: 'https://spotify.com/track/123' },
  { id: '2', title: 'Summer Luv', artist: 'Pop Star X', role: 'Co-Producer', streams: 2500000, releaseDate: '2023-09-01', verificationLink: 'https://apple.music/track/456' },
  { id: '3', title: 'Street Dreams', artist: 'Drill King', role: 'Producer', streams: 850000, releaseDate: '2023-07-20', verificationLink: 'https://spotify.com/track/789' },
  { id: '4', title: 'Midnight Drive', artist: 'Lofi Girl', role: 'Composer', streams: 420000, releaseDate: '2023-06-10', verificationLink: 'https://spotify.com/track/101' },
  { id: '5', title: 'Trap Anthem', artist: 'Young Thug', role: 'Producer', streams: 150000, releaseDate: '2023-10-05', verificationLink: 'https://spotify.com/track/112' },
  { id: '6', title: 'Sad Hours', artist: 'Juice WRLD Legacy', role: 'Producer', streams: 85000, releaseDate: '2023-05-12' }, // Unverified for demo
  { id: '7', title: 'Underground King', artist: 'Local Hero', role: 'Producer', streams: 45000, releaseDate: '2023-09-28' }, // Unverified for demo
  { id: '8', title: 'First Beat', artist: 'Yung Blake', role: 'Producer', streams: 12000, releaseDate: '2023-01-15', verificationLink: 'https://spotify.com/track/999' },
];

export const MOCK_PLACEMENT_STATS = [
  { day: 'Mon', matches: 2 },
  { day: 'Tue', matches: 5 },
  { day: 'Wed', matches: 1 },
  { day: 'Thu', matches: 8 },
  { day: 'Fri', matches: 12 },
  { day: 'Sat', matches: 4 },
  { day: 'Sun', matches: 3 },
];

export const GENRES = ['Trap', 'Lofi', 'Drill', 'RnB', 'Pop', 'Cinematic'];
export const MOODS = ['chill', 'aggressive', 'emotional', 'energetic'];