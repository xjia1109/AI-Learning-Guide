import { useCallback, useEffect, useState } from 'react';
import { INITIAL_STATE } from '../data/seedData';
import {
  AppState,
  CampusEvent,
  DialogueCategory,
  EventCategory,
  EventPublishStatus,
  GrowthLogEntry,
  GrowthUsageMode,
  QuizAttempt,
  Role,
  StudentSubmissionRecord,
} from '../types';

const STORAGE_KEY = 'ai_learning_guide_state_v1';

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      units: Array.isArray(parsed.units) && parsed.units.length ? parsed.units : INITIAL_STATE.units,
      dialoguePosts: Array.isArray(parsed.dialoguePosts) && parsed.dialoguePosts.length ? parsed.dialoguePosts : INITIAL_STATE.dialoguePosts,
      growthLogs: Array.isArray(parsed.growthLogs) && parsed.growthLogs.length ? parsed.growthLogs : INITIAL_STATE.growthLogs,
      events: Array.isArray(parsed.events) && parsed.events.length ? parsed.events : INITIAL_STATE.events,
      teacherAssignments: Array.isArray(parsed.teacherAssignments) && parsed.teacherAssignments.length ? parsed.teacherAssignments : INITIAL_STATE.teacherAssignments,
      studentSubmission: parsed.studentSubmission ?? INITIAL_STATE.studentSubmission,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function useAppStore() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const setRole = useCallback((role: Role | null) => {
    setState((prev) => ({ ...prev, activeRole: role }));
  }, []);

  const markRepliesRead = useCallback(() => {
    setState((prev) => ({ ...prev, unreadRepliesCount: 0 }));
  }, []);

  const updateUnitProgress = useCallback((unitId: number, step: number, totalSteps: number) => {
    const pct = Math.round((step / totalSteps) * 100);
    setState((prev) => ({
      ...prev,
      units: prev.units.map((u) => {
        if (u.id !== unitId) return u;
        const completed = step >= totalSteps;
        return {
          ...u,
          currentStep: step,
          totalSteps,
          progress: Math.max(u.progress, pct),
          status: completed ? 'completed' : 'in_progress',
        };
      }),
    }));
  }, []);

  const recordQuizAttempt = useCallback((attempt: QuizAttempt) => {
    setState((prev) => ({ ...prev, lastQuizAttempt: attempt }));
  }, []);

  const submitStudentAssignment = useCallback((record: Omit<StudentSubmissionRecord, 'submitted' | 'submittedAt'>) => {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const submittedAt = `${mm}/${dd} ${hh}:${min}`;
    const fullRecord: StudentSubmissionRecord = {
      ...record,
      submitted: true,
      submittedAt,
    };

    setState((prev) => {
      const existingIdx = prev.teacherAssignments.findIndex((a) => a.id === 'ta-self');
      const newTeacherCard = {
        id: 'ta-self',
        studentName: '我（剛繳交）',
        deptId: '修課同學 · 001',
        submitTime: submittedAt,
        title: record.topic.startsWith('《') ? record.topic : `《${record.topic}》`,
        wordCount: '已上傳',
        wordStatus: `${record.fileName || '報告檔案'} · 準時`,
        aiRatio: record.scopes.includes('完全獨立完成（未使用任何 AI 工具）') ? '0%（純手寫）' : '已聲明',
        declarationStatus: 'attached' as const,
        declarationSummary: `${record.scopes.join('、')}。${record.verificationNote}`,
        outline: ['1. 研究背景與問題意識', '2. 核心論點與查證資料', '3. 結論與 AI 使用透明聲明'],
        verification: `查證紀錄：${record.verificationNote || '學生已勾選確認核心論點獨立撰寫。'}`,
        excerpt: `繳交主題：${record.topic}。本作業已同步自學生端作業繳交區送出並附上 AI 使用聲明。`,
        graded: false,
      };
      const nextAssignments =
        existingIdx >= 0
          ? prev.teacherAssignments.map((a, i) => (i === existingIdx ? newTeacherCard : a))
          : [newTeacherCard, ...prev.teacherAssignments];

      return {
        ...prev,
        studentSubmission: fullRecord,
        teacherAssignments: nextAssignments,
      };
    });
  }, []);

  const addDialoguePost = useCallback(
    (payload: { type: 'teacher_qa' | 'peer_share'; category: DialogueCategory; content: string }) => {
      const randomNum = Math.floor(100 + Math.random() * 899);
      const newPost = {
        id: `dq-${Date.now()}`,
        type: payload.type,
        category: payload.category,
        author: `匿名同學 #${randomNum}`,
        timeAgo: '剛剛',
        content: payload.content,
        status: payload.type === 'teacher_qa' ? ('pending' as const) : ('answered' as const),
        helpfulCount: 1,
        likedByMe: true,
      };
      setState((prev) => ({
        ...prev,
        dialoguePosts: [newPost, ...prev.dialoguePosts],
      }));
    },
    []
  );

  const toggleHelpfulPost = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      dialoguePosts: prev.dialoguePosts.map((p) => {
        if (p.id !== postId) return p;
        const nextLiked = !p.likedByMe;
        return {
          ...p,
          likedByMe: nextLiked,
          helpfulCount: Math.max(0, p.helpfulCount + (nextLiked ? 1 : -1)),
        };
      }),
    }));
  }, []);

  const replyToDialoguePost = useCallback((postId: string, replyContent: string) => {
    setState((prev) => ({
      ...prev,
      dialoguePosts: prev.dialoguePosts.map((p) => {
        if (p.id !== postId) return p;
        return {
          ...p,
          status: 'answered',
          replyAuthor: '陳教授 · 數位素養課程',
          replyContent,
          isNew: true,
        };
      }),
      unreadRepliesCount: prev.unreadRepliesCount + 1,
    }));
  }, []);

  const addGrowthLog = useCallback((payload: { mode: GrowthUsageMode; note: string }) => {
    const now = new Date();
    const date = `${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;
    const autonomy = payload.mode === '完全獨立' ? 100 : payload.mode === '反問引導' ? 86 : 80;
    const entry: GrowthLogEntry = {
      id: `gl-${Date.now()}`,
      mode: payload.mode,
      date,
      course: '今日自主學習',
      note: payload.note,
      tool: payload.mode === '完全獨立' ? '未使用 AI · 自主實作' : `AI 輔助 · ${payload.mode}`,
      verify: '已完成自我檢核與資料核對',
      autonomy,
      durationMinutes: 40,
    };
    setState((prev) => ({
      ...prev,
      growthLogs: [entry, ...prev.growthLogs],
    }));
  }, []);

  const updateGrowthLog = useCallback((id: string, note: string, mode: GrowthUsageMode) => {
    setState((prev) => ({
      ...prev,
      growthLogs: prev.growthLogs.map((l) => (l.id === id ? { ...l, note, mode } : l)),
    }));
  }, []);

  const toggleEventRegistration = useCallback((eventId: string) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((evt) => {
        if (evt.id !== eventId) return evt;
        if (evt.studentCheckedIn) return evt;
        const registering = !evt.studentRegistered;
        const ticketCode = evt.ticketCode || `#B${Math.floor(100 + Math.random() * 899)}`;
        return {
          ...evt,
          studentRegistered: registering,
          registeredCount: Math.max(0, evt.registeredCount + (registering ? 1 : -1)),
          ticketCode: registering ? ticketCode : undefined,
        };
      }),
    }));
  }, []);

  const updateTeacherEvent = useCallback(
    (eventId: string, patch: Partial<Pick<CampusEvent, 'capacity' | 'status' | 'location' | 'dateTime'>>) => {
      setState((prev) => ({
        ...prev,
        events: prev.events.map((evt) => (evt.id === eventId ? { ...evt, ...patch } : evt)),
      }));
    },
    []
  );

  const createTeacherEvent = useCallback(
    (payload: {
      title: string;
      category: EventCategory;
      dateTime: string;
      location: string;
      capacity: number;
      description: string;
    }) => {
      const labelMap: Record<EventCategory, string> = {
        workshop: '工作坊',
        forum: '師生座談會',
        lecture: '實戰講座',
        ethics: '學術倫理',
      };
      const newEvent: CampusEvent = {
        id: `evt-${Date.now()}`,
        category: payload.category,
        categoryLabel: labelMap[payload.category],
        title: payload.title,
        dateTime: payload.dateTime,
        location: payload.location,
        speaker: '通識中心 陳教授',
        credit: '認列數位素養 2 小時',
        description: payload.description,
        capacity: payload.capacity,
        registeredCount: 0,
        status: 'open' as EventPublishStatus,
        studentRegistered: false,
      };
      setState((prev) => ({
        ...prev,
        events: [newEvent, ...prev.events],
      }));
    },
    []
  );

  const gradeTeacherAssignment = useCallback((assignmentId: string, score: number, feedback: string) => {
    setState((prev) => ({
      ...prev,
      teacherAssignments: prev.teacherAssignments.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              graded: true,
              score,
              feedback,
            }
          : a
      ),
    }));
  }, []);

  return {
    state,
    setRole,
    markRepliesRead,
    updateUnitProgress,
    recordQuizAttempt,
    submitStudentAssignment,
    addDialoguePost,
    toggleHelpfulPost,
    replyToDialoguePost,
    addGrowthLog,
    updateGrowthLog,
    toggleEventRegistration,
    updateTeacherEvent,
    createTeacherEvent,
    gradeTeacherAssignment,
  };
}
