export type ConfidenceLevel = 'Low' | 'Medium' | 'High';
export type TrendStage = 'Emerging' | 'Rising' | 'Peak' | 'Declining';

export interface SignalSource {
  name: string;
  icon: string; // We'll map this to a Lucide icon
  value: string;
}

export interface ProductOpportunity {
  id: string;
  name: string;
  opportunityScore: number;
  confidence: ConfidenceLevel;
  signals: SignalSource[];
  whyItWillSell: string;
  demandScore: number;
  trendVelocity: number;
  competitionLevel: 'Low' | 'Medium' | 'High';
  painIntensity: number;
}

export interface ProblemInsight {
  id: string;
  title: string;
  painScore: number;
  buyingIntent: 'Low' | 'Medium' | 'High';
  peoplePaying: boolean;
  validationSignals: string[];
  description: string;
  activeThreads: number;
  weeklyVelocity: number;
}

export interface PredictionData {
  id: string;
  topic: string;
  opportunityScore: number;
  confidence: number; // percentage
  volatility: 'Low' | 'Medium' | 'High';
  momentumData: { day: string; velocity: number }[];
  seasonality: string;
  saturationRisk: 'Low' | 'Medium' | 'High';
  trendDecayRisk: 'Low' | 'Medium' | 'High';
  description: string;
}

export interface TrendData {
  id: string;
  title: string;
  stage: TrendStage;
  lifespan: string;
  velocity: 'Low' | 'Medium' | 'High';
  impact: 'Tier 1' | 'Tier 2' | 'Tier 3';
  confidence: number;
  description: string;
  growthDrivers: { name: string; growth: string }[];
  opportunityScore: number;
}

export const mockProducts: ProductOpportunity[] = [
  {
    id: 'p1',
    name: 'Modular Tech Backpack',
    opportunityScore: 94,
    confidence: 'High',
    signals: [
      { name: 'TikTok Viral', icon: 'tiktok', value: '1.2M Views' },
      { name: 'Search Spike', icon: 'google', value: '+40% MoM' },
      { name: 'Low Comp', icon: 'amazon', value: 'High Demand' }
    ],
    whyItWillSell: 'Rising views on TikTok + 40% growth in Google Search + Low Amazon competition',
    demandScore: 88,
    trendVelocity: 92,
    competitionLevel: 'Low',
    painIntensity: 75
  },
  {
    id: 'p2',
    name: 'Eco-friendly Pet Water Bottle',
    opportunityScore: 82,
    confidence: 'High',
    signals: [
      { name: 'Pinterest', icon: 'pinterest', value: 'Trending' },
      { name: 'Search', icon: 'google', value: '+210% YoY' }
    ],
    whyItWillSell: 'Sustainable pet care search volume increased by 210% this quarter.',
    demandScore: 85,
    trendVelocity: 78,
    competitionLevel: 'Medium',
    painIntensity: 60
  },
  {
    id: 'p3',
    name: 'Collapsible Silicon Kettle',
    opportunityScore: 78,
    confidence: 'Medium',
    signals: [
      { name: 'TikTok', icon: 'tiktok', value: 'Rising' },
      { name: 'Amazon', icon: 'amazon', value: 'BSR Drop' }
    ],
    whyItWillSell: 'Travelers seeking space-saving gear; consistent moderate demand.',
    demandScore: 70,
    trendVelocity: 65,
    competitionLevel: 'Medium',
    painIntensity: 80
  },
  {
    id: 'p4',
    name: 'AI Self-Cleaning Litter Box',
    opportunityScore: 89,
    confidence: 'High',
    signals: [
      { name: 'Google', icon: 'google', value: 'Breakout' },
      { name: 'Meta Ads', icon: 'meta', value: 'High ROAS' }
    ],
    whyItWillSell: 'High pain point resolution for pet owners; willingness to pay premium is validated.',
    demandScore: 95,
    trendVelocity: 85,
    competitionLevel: 'High',
    painIntensity: 95
  }
];

export const mockProblems: ProblemInsight[] = [
  {
    id: 'pr1',
    title: 'Remote Team Burnout',
    painScore: 92,
    buyingIntent: 'High',
    peoplePaying: true,
    validationSignals: [
      '4 SaaS competitors growing 15% MoM',
      'Heavy search volume for "Async Culture Tools"',
      'High engagement on LinkedIn rants about meeting fatigue'
    ],
    description: 'Surface high-velocity market friction. Where others see pain, we map the forge for your next solution.',
    activeThreads: 840,
    weeklyVelocity: 12
  },
  {
    id: 'pr2',
    title: 'Slow Shopify Checkout',
    painScore: 84,
    buyingIntent: 'Medium',
    peoplePaying: true,
    validationSignals: [
      'Merchants losing up to 22% of mobile conversions due to headless latency.'
    ],
    description: 'Merchants losing up to 22% of mobile conversions due to headless latency.',
    activeThreads: 320,
    weeklyVelocity: 5
  },
  {
    id: 'pr3',
    title: 'Vector DB Cost Bloat',
    painScore: 79,
    buyingIntent: 'High',
    peoplePaying: true,
    validationSignals: [
      'LLM startups struggling with $5k/mo Pinecone bills for small RAG apps.'
    ],
    description: 'LLM startups struggling with $5k/mo Pinecone bills for small RAG apps.',
    activeThreads: 150,
    weeklyVelocity: 25
  },
  {
    id: 'pr4',
    title: 'AI Agent Jailbreaking',
    painScore: 76,
    buyingIntent: 'High',
    peoplePaying: true,
    validationSignals: [
      'Enterprise fear of prompt injection in customer-facing support agents.'
    ],
    description: 'Enterprise fear of prompt injection in customer-facing support agents.',
    activeThreads: 500,
    weeklyVelocity: 40
  }
];

export const mockPredictions: PredictionData[] = [
  {
    id: 'pd1',
    topic: 'Adaptive Sustainable Logistics',
    opportunityScore: 88,
    confidence: 92,
    volatility: 'Low',
    momentumData: [
      { day: 'Day 1', velocity: 20 },
      { day: 'Day 5', velocity: 25 },
      { day: 'Day 10', velocity: 35 },
      { day: 'Day 15', velocity: 40 },
      { day: 'Day 20', velocity: 55 },
      { day: 'Day 25', velocity: 70 },
      { day: 'Day 30', velocity: 90 },
    ],
    seasonality: 'PEAKING IN Q4',
    saturationRisk: 'Medium',
    trendDecayRisk: 'Low',
    description: 'AI predicts a 42% surge in mid-market adoption for carbon-neutral fulfillment chains by late Q4. Current momentum is exceeding historical benchmarks by 2.4x.'
  }
];

export const mockTrends: TrendData[] = [
  {
    id: 't1',
    title: 'Spatial Commerce Interfaces',
    stage: 'Rising',
    lifespan: '18-24 Mo.',
    velocity: 'High',
    impact: 'Tier 1',
    confidence: 94.2,
    description: 'The fusion of immersive visualization and transactional layers in e-commerce is seeing a 340% YoY increase in patent filings.',
    growthDrivers: [
      { name: '#Web3Gaming', growth: '+124%' },
      { name: 'Generative Audio', growth: '+89%' },
      { name: '#BioHacking', growth: '+45%' },
      { name: 'Edge AI Units', growth: '+312%' }
    ],
    opportunityScore: 892
  },
  {
    id: 't2',
    title: 'Sustainable Cobalt Alternatives',
    stage: 'Emerging',
    lifespan: '36+ Mo.',
    velocity: 'Medium',
    impact: 'Tier 2',
    confidence: 85.0,
    description: 'New battery chemistries utilizing salt and iron are gaining institutional funding.',
    growthDrivers: [],
    opportunityScore: 750
  },
  {
    id: 't3',
    title: 'PFP-Style NFTs',
    stage: 'Declining',
    lifespan: '3-6 Mo.',
    velocity: 'Low',
    impact: 'Tier 3',
    confidence: 98.0,
    description: 'Market saturation and low secondary liquidity indicators suggest a sharp cooling...',
    growthDrivers: [],
    opportunityScore: 210
  },
  {
    id: 't4',
    title: 'Remote-First Office Tech',
    stage: 'Peak',
    lifespan: '12-18 Mo.',
    velocity: 'Medium',
    impact: 'Tier 1',
    confidence: 90.5,
    description: 'Platform consolidation phase as major players integrate virtual workspace...',
    growthDrivers: [],
    opportunityScore: 680
  }
];
