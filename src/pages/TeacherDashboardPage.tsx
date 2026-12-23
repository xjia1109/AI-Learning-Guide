import { useState } from 'react';
import { Icon } from '../components/Icon';
import { CampusEvent, DialogueQuestion, RouteId, TeacherAssignment } from '../types';

interface TeacherDashboardPageProps {
  questions: DialogueQuestion[];
  assignments: TeacherAssignment[];
  events: CampusEvent[];
  onReply: (postId: string, replyContent: string) => void;
  onNavigate: (route: RouteId) => void;
  onSwitchToStudent: () => void;
  onLogout: () => void;
  onToast: (msg: string) => void;
}

export function TeacherDashboardPage({
  questions,
  assignments,
  events,
  onReply,
  onNavigate,
  onSwitchToStudent,
  onLogout,
  onToast,
}: TeacherDashboardPageProps) {
  const [openReplyId, setOpenReplyId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const pendingQuestions = questions.filter((q) => q.type === 'teacher_qa' && q.status === 'pending');
  const answeredQuestions = questions.filter((q) => q.type === 'teacher_qa' && q.status === 'answered');
  const pendingAssignmentsCount = assignments.filter((a) => !a.graded).length;
  const featuredEvent = events.find((e) => e.featured) || events[0];

  const handleSendReply = (postId: string) => {
    const val = (drafts[postId] || '').trim();
    if (!val) return;
    onReply(postId, val);
    setOpenReplyId(null);
    setDrafts((prev) => ({ ...prev, [postId]: '' }));
    onToast('回覆已送出並同步至學生端匿名問答區');
  };

  return (
    <>
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/30 px-page-margin py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-md bg-lavender-soft flex items-center justify-center text-light-primary border border-light-outline-variant/40 shrink-0">
            <Icon name="school" className="text-headline-md" />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-headline text-title-lg text-light-on-surface leading-tight truncate">AI學習指南</h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm shrink-0">
                教師端
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              陳教授 · 數位素養與批判思考
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onSwitchToStudent}
            aria-label="切換學生視角"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft hover:text-light-primary transition-colors shrink-0 cursor-pointer"
          >
            <Icon name="swap_horiz" className="text-title-md" />
            <span className="font-label text-label-md whitespace-nowrap">學生版</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            aria-label="登出回到登入頁"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft hover:text-light-primary transition-colors cursor-pointer"
          >
            <Icon name="logout" className="text-title-lg" />
          </button>
        </div>
      </header>

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-6">
        {/* Section 1: Class AI Literacy Overview */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-title-md text-light-on-surface">班級 AI 素養與困惑總覽</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                128 位修課學生 · 作業平均繳交率 88%
              </p>
            </div>
            <span
              role="status"
              className="shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md tabular-nums whitespace-nowrap"
            >
              {pendingQuestions.length} 則待回覆
            </span>
          </header>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-light-surface-container-low rounded-sm p-3 flex flex-col gap-1">
              <span className="font-body text-body-sm text-light-on-surface-variant">主要困惑：引用規範</span>
              <span className="font-display text-display-lg-mobile text-light-primary tabular-nums">48%</span>
            </div>
            <div className="bg-light-surface-container-low rounded-sm p-3 flex flex-col gap-1">
              <span className="font-body text-body-sm text-light-on-surface-variant">依賴焦慮回報</span>
              <span className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">32%</span>
            </div>
          </div>

          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            本週學生多集中在「文獻翻譯與摘要如何標註」提問，建議於下次課堂補充說明。
          </p>
        </article>

        {/* Section 2A: Pending Anonymous Student Questions */}
        <section aria-labelledby="pending-questions-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 id="pending-questions-heading" className="font-headline text-title-lg text-light-on-surface">
              待回覆匿名提問
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('teacher-dialogue')}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary hover:bg-lavender-tint transition-colors font-label text-label-md tabular-nums cursor-pointer whitespace-nowrap"
            >
              共 {pendingQuestions.length} 則 · 查看全部
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {pendingQuestions.slice(0, 3).map((q) => {
              const isOpen = openReplyId === q.id;
              return (
                <article
                  key={q.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3.5 shadow-sm"
                >
                  <header className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                        {q.category}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">{q.author}</span>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {q.timeAgo}
                    </span>
                  </header>

                  <p className="font-body text-body-md text-light-on-surface text-pretty">{q.content}</p>

                  {isOpen ? (
                    <div className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant/40">
                      <textarea
                        rows={2}
                        value={drafts[q.id] || ''}
                        onChange={(e) => setDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="輸入回覆給這位同學的建議..."
                        className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md px-3 py-2 focus:border-light-primary focus:outline-none"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setOpenReplyId(null)}
                          className="px-4 py-1.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md cursor-pointer"
                        >
                          取消
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSendReply(q.id)}
                          className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                        >
                          送出回覆
                        </button>
                      </div>
                    </div>
                  ) : (
                    <footer className="flex items-center justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => setOpenReplyId(q.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
                      >
                        <Icon name="reply" className="text-title-md" />
                        <span>回覆同學</span>
                      </button>
                    </footer>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 2B: Published Replies */}
        <section aria-labelledby="answered-questions-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 id="answered-questions-heading" className="font-headline text-title-lg text-light-on-surface">
              已公開回覆
            </h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md tabular-nums">
              {answeredQuestions.length} 則
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {answeredQuestions.slice(0, 2).map((q) => (
              <article
                key={q.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm"
              >
                <header className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                    {q.category}
                  </span>
                  <span className="font-label text-label-sm text-success">已公開回覆</span>
                </header>
                <p className="font-body text-body-md text-light-on-surface text-pretty">{q.content}</p>
                <div className="bg-light-surface-container-low border border-light-outline-variant/40 rounded-sm p-3.5">
                  <p className="font-body text-body-sm text-light-on-surface-variant">{q.replyContent}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Teacher Management Shortcuts */}
        <section aria-labelledby="teacher-tools-heading" className="flex flex-col gap-3">
          <h2 id="teacher-tools-heading" className="font-headline text-title-lg text-light-on-surface">
            教學與活動管理
          </h2>

          <div className="grid grid-cols-2 gap-3 items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('teacher-grading')}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                <Icon name="assignment" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">作業區管理</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">3 項作業任務</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('teacher-grading')}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                <Icon name="rate_review" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">作業區評分</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {pendingAssignmentsCount} 份待評分
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('guidelines')}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                <Icon name="menu_book" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">課程 AI 指引</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">檢視與更新規範</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('teacher-events')}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                <Icon name="event" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">座談活動管理</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {featuredEvent ? `12/08 已報名 ${featuredEvent.registeredCount} 人` : '管理活動'}
                </p>
              </div>
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
