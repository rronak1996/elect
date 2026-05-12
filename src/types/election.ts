// ============================================================
// CivicLens AI — Core Type Definitions
// ============================================================

export interface Election {
  id: string;
  name: string;
  year: number;
  type: 'general' | 'state' | 'local' | 'by-election';
  status: 'upcoming' | 'ongoing' | 'completed';
  totalSeats: number;
  totalVoters: number;
  turnoutPercentage: number;
  date: string;
  results?: ElectionResult[];
}

export interface ElectionResult {
  partyId: string;
  seatsWon: number;
  seatContested: number;
  voteShare: number;
  leadingIn: number;
}

export interface Constituency {
  id: string;
  name: string;
  state: string;
  type: 'general' | 'sc' | 'st';
  totalVoters: number;
  turnoutPercentage: number;
  winningCandidate?: string;
  winningParty?: string;
  winningMargin?: number;
  historicalData: HistoricalResult[];
  demographics?: Demographics;
  issues?: string[];
}

export interface HistoricalResult {
  year: number;
  winner: string;
  party: string;
  votes: number;
  margin: number;
  turnout: number;
}

export interface Demographics {
  urbanRural: { urban: number; rural: number };
  literacy: number;
  avgIncome: number;
  population: number;
  genderRatio: { male: number; female: number };
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  partyId: string;
  constituency: string;
  constituencyId: string;
  age: number;
  education: string;
  profession: string;
  criminalCases: number;
  assets: number;
  votes?: number;
  voteShare?: number;
  status: 'won' | 'lost' | 'leading' | 'trailing' | 'contested';
  promises: string[];
  trustScore: number;
  image?: string;
  socialMedia?: {
    twitter?: string;
    facebook?: string;
  };
  previousTerms: number;
  sentiment?: SentimentData;
}

export interface SentimentData {
  positive: number;
  negative: number;
  neutral: number;
  trending: 'up' | 'down' | 'stable';
  mentions: number;
}

export interface Party {
  id: string;
  name: string;
  shortName: string;
  color: string;
  gradient: string;
  seatsWon: number;
  seatsContested: number;
  voteShare: number;
  leadingIn: number;
  president: string;
  founded: number;
  ideology: string;
  allianceName?: string;
}

export interface ManifestoItem {
  id: string;
  category: string;
  promise: string;
  status: 'fulfilled' | 'partially' | 'unfulfilled' | 'pending';
  feasibilityScore: number;
}

export interface SpeechAnalysis {
  id: string;
  candidateId: string;
  text: string;
  emotionalTone: {
    joy: number;
    anger: number;
    fear: number;
    sadness: number;
    surprise: number;
    trust: number;
  };
  propagandaScore: number;
  nationalismScore: number;
  aggressionLevel: number;
  promisesMade: string[];
  keywords: { word: string; frequency: number }[];
}

export interface MisinformationReport {
  id: string;
  claim: string;
  source: string;
  authenticityScore: number;
  verdict: 'true' | 'false' | 'misleading' | 'unverified';
  sourceTrustRating: number;
  explanation: string;
  checkedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DashboardStats {
  totalConstituencies: number;
  totalCandidates: number;
  averageTurnout: number;
  resultsDecided: number;
  leadingParty: string;
  lastUpdated: string;
}

export interface CoalitionParty {
  partyId: string;
  partyName: string;
  seats: number;
  color: string;
}

export interface CoalitionSimulation {
  id: string;
  name: string;
  parties: CoalitionParty[];
  totalSeats: number;
  majorityMark: number;
  probability: number;
  regionalImpact: { state: string; seats: number }[];
}
