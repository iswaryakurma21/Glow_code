
export type AnalysisTab = 'skin' | 'hair';

export interface BaseProfile {
  id: string;
  name: string;
  icon: string;
  effect: string;
  theme: string;
}

export interface Concern {
  id: string;
  name: string;
  icon: string;
}

export interface DiagnosticResult {
  summary: string;
  primaryReagent: {
    name: string;
    rationale: string;
    dwellTime: string;
    absorptionRate: string;
  };
  secondaryReagent: {
    name: string;
    rationale: string;
  };
  routine: {
    am: string[];
    pm: string[];
    weekly: string[];
  };
  diet: {
    include: string[];
    avoid: string[];
  };
  groundingSources: Array<{
    title: string;
    uri: string;
  }>;
}

export interface ThemeColors {
  primary: string;
  bg: string;
  text: string;
  accent: string;
  border: string;
  gradient: string;
  neonShadow: string;
}
