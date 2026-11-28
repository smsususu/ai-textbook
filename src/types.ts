export type LevelId = 'beginner' | 'intermediate' | 'advanced';

export interface LevelInfo {
  id: LevelId;
  label: string;
  subtitle: string;
  lessonIds: number[];
}

export interface FlowStep {
  label: string;
  sublabel?: string;
  /** Explicit label shown alongside the downward arrow to the next step */
  arrowLabel?: string;
  role?: 'normal' | 'navy' | 'accent' | 'safe' | 'warn';
}

export interface FlowDiagram {
  kind: 'flow';
  title: string;
  takeaway: string;
  direction?: 'vertical' | 'cycle';
  steps: FlowStep[];
}

export interface CompareColumn {
  heading: string;
  verdict: 'good' | 'bad' | 'neutral';
  verdictLabel: string;
  items: { label: string; detail: string }[];
}

export interface CompareDiagram {
  kind: 'compare';
  title: string;
  takeaway: string;
  columns: [CompareColumn, CompareColumn];
}

export interface BarItem {
  label: string;
  valueText: string;
  percent: number; // 0 to 100
  tone?: 'navy' | 'safe' | 'warn' | 'muted';
  note?: string;
}

export interface BarsDiagram {
  kind: 'bars';
  title: string;
  takeaway: string;
  scaleCaption?: string;
  items: BarItem[];
}

export interface LayerItem {
  name: string;
  analogy: string;
  contents: string[];
  tone?: 'navy' | 'safe' | 'warn' | 'neutral';
}

export interface LayersDiagram {
  kind: 'layers';
  title: string;
  takeaway: string;
  boundaryLabel?: string;
  layers: LayerItem[];
}

export interface BranchNode {
  label: string;
  note?: string;
}

export interface BranchDiagram {
  kind: 'branch';
  title: string;
  takeaway: string;
  mainLabel: string;
  branchLabel: string;
  mainBefore: BranchNode[];
  branchSteps: BranchNode[];
  outcomeSafe: string;
  outcomeDiscard: string;
}

export interface MatrixCell {
  title: string;
  tag: string;
  body: string;
  tone?: 'navy' | 'safe' | 'warn' | 'neutral';
}

export interface MatrixDiagram {
  kind: 'matrix';
  title: string;
  takeaway: string;
  cells: MatrixCell[];
}

export type LessonDiagram =
  | FlowDiagram
  | CompareDiagram
  | BarsDiagram
  | LayersDiagram
  | BranchDiagram
  | MatrixDiagram;

export interface GlossaryItem {
  term: string;
  analogy: string;
  oneLiner: string;
}

export interface CommonPitfall {
  title: string;
  body: string;
}

export interface MiniPracticePick {
  kind: 'pick';
  title: string;
  instruction: string;
  options: {
    id: string;
    label: string;
    isBest: boolean;
    feedback: string;
  }[];
}

export interface MiniPracticeSort {
  kind: 'sort';
  title: string;
  instruction: string;
  categoryA: string;
  categoryB: string;
  items: {
    id: string;
    text: string;
    correct: 'A' | 'B';
    reason: string;
  }[];
}

export interface MiniPracticeChecklist {
  kind: 'checklist';
  title: string;
  instruction: string;
  checks: string[];
  completionNote: string;
}

export type MiniPractice = MiniPracticePick | MiniPracticeSort | MiniPracticeChecklist;

export interface PromptTemplate {
  title: string;
  scene: string;
  body: string;
  /** Concrete example showing what to put in the blanks */
  fillExample: string;
  keyTakeaway: string;
}

export interface QuizOption {
  id: string;
  label: string;
  /** Specific 1-line conclusion explaining why this choice is right or wrong */
  conclusion: string;
  /** Up to 2 lines concrete reason */
  explanation: string;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
  correctOptionId: string;
}

export interface ReviewQuestion {
  question: string;
  options: {
    id: string;
    label: string;
  }[];
  correctOptionId: string;
  explanation: string;
}

export interface Lesson {
  id: number;
  level: LevelId;
  title: string;
  shortTitle: string;
  durationMinutes: number;
  specialNotice?: string;
  goal: string;
  /** Split into short 1-message paragraphs */
  whyUseful: string[];
  diagrams: LessonDiagram[];
  glossary: GlossaryItem[];
  commonPitfall: CommonPitfall;
  miniPractice: MiniPractice;
  promptTemplate: PromptTemplate;
  quiz: QuizQuestion;
  reviewQuestion: ReviewQuestion;
}

export interface UserState {
  version: number;
  completedLessons: Record<number, string>; // lessonId -> ISO date string of completion
  quizAnswers: Record<number, { selectedId: string; isCorrect: boolean }>;
  miniPracticeDone: Record<number, boolean>;
  savedAssetIds: number[]; // manually bookmarked lesson IDs
  weeklyGoal: number; // 2..5
  lastVisitedLessonId: number | null;
  theme: 'light' | 'dark' | null;
}
