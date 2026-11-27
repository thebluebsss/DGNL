export type DomainId = 'math' | 'language' | 'natural-science' | 'social-science';

export type DifficultyLevel = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng' | 'Vận dụng cao';

export type ExamTarget = 'HSA' | 'V-ACT' | 'HSA & V-ACT';

export interface FormulaItem {
  label: string;
  expression: string;
  note?: string;
}

export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface KnowledgeSection {
  id: string;
  title: string;
  summary: string;
  keyPoints?: string[];
  formulas?: FormulaItem[];
  table?: ComparisonTable;
  solveTip?: string;
  examTrap?: string;
}

export interface WorkedExample {
  id: string;
  topicId: string;
  domainId: DomainId;
  code: string;
  difficulty: DifficultyLevel;
  examTarget: ExamTarget;
  context?: string;
  question: string;
  options: {
    label: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  solutionSteps: string[];
  keyTakeaway: string;
}

export interface KnowledgeTopic {
  id: string;
  domainId: DomainId;
  index: string;
  title: string;
  subtitle: string;
  examTarget: ExamTarget;
  weightNote: string;
  overview: string;
  sections: KnowledgeSection[];
  examples: WorkedExample[];
}

export interface KnowledgeDomain {
  id: DomainId;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  hsaShare: string;
  vactShare: string;
  accentTextClass: string;
  topics: KnowledgeTopic[];
}

export interface QuickReferenceEntry {
  id: string;
  domainId: DomainId;
  topicId: string;
  category: string;
  title: string;
  formulaOrFact: string;
  explanation: string;
}

export interface ExamStrategyTip {
  id: string;
  domainId: DomainId;
  topicId: string;
  category: string;
  examRef: string;
  title: string;
  recognition: string;
  steps: string[];
  commonTrap: string;
}

export type AppView = 'overview' | 'library' | 'tips' | 'reference' | 'exercises';
