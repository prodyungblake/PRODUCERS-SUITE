export interface BeatMetadata {
  id: string;
  filename: string;
  genre: string;
  bpm: number;
  key: string;
  mood: 'chill' | 'aggressive' | 'emotional' | 'energetic' | 'unknown';
  uploadedAt: string;
  tags: string[];
}

export interface CompetitorData {
  id: string;
  channelName: string;
  subscribers: number;
  avgViews: number;
  engagementRate: number;
  uploadSchedule: string; // e.g., "Mon, Wed 18:00"
}

export interface VideoMetric {
  title: string;
  views: number;
  uploadDate: string;
  performanceScore: number; // 0-100
}

export interface PipelineStep {
  id: number;
  name: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  description: string;
}

export interface PlacementMatch {
  id: string;
  beatName: string;
  artistName: string;
  songTitle: string;
  platform: 'Spotify' | 'Apple Music' | 'YouTube' | 'SoundCloud';
  detectedAt: string;
  streams: number;
  status: 'Licensed' | 'Unclaimed' | 'Dispute';
  artworkUrl?: string;
}

export interface TrackCredit {
  id: string;
  title: string;
  artist: string;
  role: string;
  streams: number;
  releaseDate: string;
  artworkUrl?: string;
  verificationLink?: string; // Link to DSP/Social proof
}

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  instagramConnected: boolean;
  instagramStats?: {
    followers: number;
    unfollowers: number; // New metric
    engagement: string;
  };
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  BEAT_MANAGER = 'BEAT_MANAGER',
  COMPETITOR_ANALYTICS = 'COMPETITOR_ANALYTICS',
  WORKFLOW = 'WORKFLOW',
  PLACEMENT_MONITOR = 'PLACEMENT_MONITOR',
  PRODUCER_PROFILE = 'PRODUCER_PROFILE',
  SETTINGS = 'SETTINGS',
}