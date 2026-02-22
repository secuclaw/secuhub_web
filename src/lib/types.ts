export type MarketCategory = 
  | 'threat-intel' 
  | 'vuln-scanner' 
  | 'compliance' 
  | 'phishing-sim' 
  | 'incident-response' 
  | 'forensic' 
  | 'supply-chain' 
  | 'pentest';

export interface CategoryInfo {
  id: MarketCategory;
  name: string;
  nameZh: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export const CATEGORY_INFO: Record<MarketCategory, CategoryInfo> = {
  'threat-intel': {
    id: 'threat-intel',
    name: 'Threat Intelligence',
    nameZh: '威胁情报',
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
  },
  'vuln-scanner': {
    id: 'vuln-scanner',
    name: 'Vulnerability Scanner',
    nameZh: '漏洞扫描',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
  },
  'compliance': {
    id: 'compliance',
    name: 'Compliance',
    nameZh: '合规审计',
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
  },
  'phishing-sim': {
    id: 'phishing-sim',
    name: 'Phishing Simulation',
    nameZh: '钓鱼模拟',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
  },
  'incident-response': {
    id: 'incident-response',
    name: 'Incident Response',
    nameZh: '应急响应',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  'forensic': {
    id: 'forensic',
    name: 'Forensic Analysis',
    nameZh: '取证分析',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
  'supply-chain': {
    id: 'supply-chain',
    name: 'Supply Chain',
    nameZh: '供应链安全',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
  },
  'pentest': {
    id: 'pentest',
    name: 'Penetration Testing',
    nameZh: '渗透测试',
    color: 'text-pink-400',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
  },
};

export type VisualizationType = 
  | 'chart'
  | 'table'
  | 'timeline'
  | 'graph'
  | 'map'
  | 'gauge'
  | 'heatmap'
  | 'treemap'
  | 'sankey'
  | 'custom';

export type VisualizationCategory =
  | 'dashboard'
  | 'report'
  | 'widget'
  | 'panel'
  | 'modal';

export interface SkillVisualizationConfig {
  id: string;
  name: string;
  description?: string;
  type: VisualizationType;
  category?: VisualizationCategory;
  dataSource: string;
  dataTransform?: string;
  refreshInterval?: number;
  config: Record<string, unknown>;
  layout?: {
    width?: number | 'auto' | '100%';
    height?: number | 'auto' | '100%';
    minWidth?: number;
    minHeight?: number;
  };
  styling?: {
    theme?: 'light' | 'dark' | 'auto';
    colorPalette?: string[];
  };
  interactions?: Array<{
    type: 'click' | 'hover' | 'select' | 'drilldown';
    action: string;
    params?: Record<string, unknown>;
  }>;
  permissions?: {
    viewRoles?: string[];
    editRoles?: string[];
  };
}

export interface Skill {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
  category: MarketCategory;
  tags: string[];
  visualizations?: SkillVisualizationConfig[];
  rating: number;
  downloads: number;
  installed?: boolean;
  createdAt?: string;
  updatedAt?: string;
  longDescription?: string;
  installationCount?: number;
  lastUpdated?: string;
}

export interface SkillsResponse {
  skills: Skill[];
  total: number;
  page: number;
  pageSize: number;
}

export interface SkillResponse {
  skill: Skill;
}

export interface SkillFilters {
  search?: string;
  category?: MarketCategory | null;
  tags?: string[];
  installed?: boolean | null;
}

export type SortOption = 'name' | 'rating' | 'downloads' | 'newest';
