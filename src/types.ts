export type Role = 'student' | 'teacher';

export type RouteId =
  | 'login'
  // Student routes
  | 'student-home'
  | 'courses'
  | 'unit-detail'
  | 'quiz'
  | 'quiz-result'
  | 'guidelines'
  | 'assignment-submit'
  | 'dialogue'
  | 'growth'
  | 'events'
  // Teacher routes
  | 'teacher-dashboard'
  | 'teacher-grading'
  | 'teacher-dialogue'
  | 'teacher-events'
  | 'teacher-event-create';

export type UnitStatus = 'completed' | 'in_progress' | 'not_started';

export interface CourseUnitSection {
  step: number;
  percent: number;
  tag: string;
  heading: string;
  body: string;
  takeaway: string;
  goodExample?: string;
  badExample?: string;
}

export interface CourseUnit {
  id: number;
  title: string;
  duration: string;
  subtitle: string;
  description: string;
  status: UnitStatus;
  progress: number;
  currentStep?: number;
  totalSteps?: number;
  highlights?: string[];
  sections?: CourseUnitSection[];
}

export interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
  explain: string;
}

export interface QuizQuestion {
  id: string;
  index: number;
  typeLabel: string;
  topic: string;
  question: string;
  options: QuizOption[];
  reviewTip: string;
}

export interface QuizAttempt {
  answers: Record<string, string>;
  score: number;
  correctCount: number;
  totalCount: number;
  completedAt: string;
}

export type DialogueCategory = '報告引用' | '思考依賴' | '工具技巧' | '程式與數據' | '提問技巧' | '資料查證' | '簡報規範';

export interface DialogueQuestion {
  id: string;
  type: 'teacher_qa' | 'peer_share';
  category: DialogueCategory;
  author: string;
  timeAgo: string;
  content: string;
  status: 'pending' | 'answered';
  replyAuthor?: string;
  replyContent?: string;
  helpfulCount: number;
  likedByMe?: boolean;
  isNew?: boolean;
}

export type GrowthUsageMode = '僅整理大綱' | '反問引導' | '完全獨立';

export interface GrowthLogEntry {
  id: string;
  mode: GrowthUsageMode;
  date: string;
  course: string;
  note: string;
  tool: string;
  verify: string;
  autonomy: number;
  durationMinutes: number;
}

export interface GrowthMilestone {
  id: string;
  title: string;
  description: string;
  achieved: boolean;
  progressText?: string;
}

export type EventCategory = 'workshop' | 'forum' | 'lecture' | 'ethics';
export type EventPublishStatus = 'open' | 'paused' | 'draft';

export interface CampusEvent {
  id: string;
  category: EventCategory;
  categoryLabel: string;
  featured?: boolean;
  title: string;
  dateTime: string;
  location: string;
  speaker?: string;
  credit?: string;
  description: string;
  agenda?: string[];
  prepNote?: string;
  capacity: number | null; // null means unlimited
  registeredCount: number;
  status: EventPublishStatus;
  studentRegistered?: boolean;
  studentCheckedIn?: boolean;
  ticketCode?: string;
}

export interface StudentSubmissionRecord {
  submitted: boolean;
  topic: string;
  fileName: string;
  scopes: string[];
  verificationNote: string;
  confirmed: boolean;
  submittedAt: string;
}

export interface TeacherAssignment {
  id: string;
  studentName: string;
  deptId: string;
  submitTime: string;
  title: string;
  wordCount: string;
  wordStatus: string;
  aiRatio: string;
  declarationStatus: 'attached' | 'needs_supplement';
  declarationSummary: string;
  systemAlertTitle?: string;
  outline: string[];
  verification: string;
  excerpt: string;
  graded: boolean;
  score?: number;
  feedback?: string;
}

export interface AppState {
  activeRole: Role | null;
  units: CourseUnit[];
  dialoguePosts: DialogueQuestion[];
  growthLogs: GrowthLogEntry[];
  events: CampusEvent[];
  studentSubmission: StudentSubmissionRecord;
  teacherAssignments: TeacherAssignment[];
  lastQuizAttempt: QuizAttempt | null;
  unreadRepliesCount: number;
}
