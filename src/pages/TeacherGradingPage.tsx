import { useMemo, useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { TeacherAssignment } from '../types';

interface TeacherGradingPageProps {
  assignments: TeacherAssignment[];
  onBack: () => void;
  onGrade: (id: string, score: number, feedback: string) => void;
  onToast: (msg: string) => void;
}

type FilterKey = 'all' | 'pending' | 'needs_supplement' | 'graded';

const QUICK_TAGS = ['論點清晰', 'AI 聲明完整', '查證紮實', '請補充 AI 標註'];

export function TeacherGradingPage({ assignments, onBack, onGrade, onToast }: TeacherGradingPageProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [active, setActive] = useState<TeacherAssignment | null>(null);
  const [scoreInput, setScoreInput] = useState('');
  const [feedbackInput, setFeedbackInput] = useState('');

  const query = search.trim().toLowerCase();

  const counts = useMemo(() => {
    const pending = assignments.filter((a) => !a.graded).length;
    const supp = assignments.filter((a) => !a.graded && a.declarationStatus === 'needs_supplement').length;
    const graded = assignments.filter((a) => a.graded).length;
    return { all: assignments.length, pending, supp, graded };
  }, [assignments]);

  const gradedAvg = useMemo(() => {
    const gradedList = assignments.filter((a) => a.graded && typeof a.score === 'number');
    if (!gradedList.length) return '87.4';
    const avg = gradedList.reduce((acc, a) => acc + (a.score || 0), 0) / gradedList.length;
    return avg.toFixed(1);
  }, [assignments]);

  const filtered = useMemo(() => {
    return assignments
      .filter((a) => {
        if (filter === 'pending') return !a.graded;
        if (filter === 'needs_supplement') return !a.graded && a.declarationStatus === 'needs_supplement';
        if (filter === 'graded') return a.graded;
        return true;
      })
      .filter((a) =>
        query
          ? `${a.studentName} ${a.title} ${a.deptId} ${a.declarationSummary}`.toLowerCase().includes(query)
          : true
      );
  }, [assignments, filter, query]);

  const pendingList = filtered.filter((a) => !a.graded);
  const gradedList = filtered.filter((a) => a.graded);

  const openModal = (item: TeacherAssignment) => {
    setActive(item);
    setScoreInput(item.score !== undefined ? String(item.score) : '88');
    setFeedbackInput(item.feedback || '');
  };

  const handleSave = () => {
    if (!active) return;
    const score = Math.min(100, Math.max(0, Number(scoreInput) || 0));
    onGrade(active.id, score, feedbackInput.trim() || '已完成批閱，表現良好。');
    onToast(`已儲存 ${active.studentName} 的評分（${score} 分）`);
    setActive(null);
  };

  return (
    <>
      <SubHeader
        title="作業區評分"
        subtitle="期末報告初稿 · 評分與 AI 聲明檢視"
        onBack={onBack}
        backLabel="返回教師端總覽"
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {/* Assignment Stats Summary */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-title-md text-light-on-surface">期末報告初稿與 AI 聲明</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                截止 12/18 · 已繳交 112/128 份
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md tabular-nums">
              {counts.pending} 份待評分
            </span>
          </header>

          <p className="font-body text-body-sm text-light-on-surface-variant">
            評分重點：確認學生是否清楚標註 AI 輔助段落，並保有個人論點與文獻查證。
          </p>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-light-surface-container-low rounded-sm p-3">
              <span className="font-body text-label-sm text-light-on-surface-variant">已評分</span>
              <p className="font-display text-title-lg text-light-on-surface tabular-nums mt-0.5">
                {counts.graded} / {counts.all}
              </p>
            </div>
            <div className="bg-light-surface-container-low rounded-sm p-3">
              <span className="font-body text-label-sm text-light-on-surface-variant">班級平均</span>
              <p className="font-display text-title-lg text-light-primary tabular-nums mt-0.5">{gradedAvg} 分</p>
            </div>
            <div className="bg-light-surface-container-low rounded-sm p-3">
              <span className="font-body text-label-sm text-light-on-surface-variant">最高分</span>
              <p className="font-display text-title-lg text-light-on-surface tabular-nums mt-0.5">96 分</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/40 text-body-sm">
            <span className="text-light-on-surface-variant">成績分布（已評 94 份）</span>
            <span className="font-label text-label-sm text-light-on-surface tabular-nums">
              90+：38 · 80–89：41 · &lt;80：15
            </span>
          </div>
        </article>

        {/* Search & Filter */}
        <div className="flex flex-col gap-3">
          <div className="relative">
            <Icon
              name="search"
              className="text-title-lg text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜尋學生姓名、報告主題或系級..."
              className="w-full rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest pl-10 pr-4 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'all' as FilterKey, label: `全部 ${counts.all}` },
              { id: 'pending' as FilterKey, label: `待評分 ${counts.pending}` },
              { id: 'needs_supplement' as FilterKey, label: `聲明待補充 ${counts.supp}` },
              { id: 'graded' as FilterKey, label: `已評分 ${counts.graded}` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  filter === tab.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pending Assignments */}
        {pendingList.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">待評分作業</h2>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {pendingList.length} 份
              </span>
            </div>

            {pendingList.map((item) => {
              const needsSupp = item.declarationStatus === 'needs_supplement';
              return (
                <article
                  key={item.id}
                  onClick={() => openModal(item)}
                  className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm hover:border-light-primary/50 transition-colors cursor-pointer"
                >
                  <header className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ${
                          needsSupp
                            ? 'bg-light-surface-container-low text-warning border border-warning/25'
                            : 'bg-lavender-soft text-light-primary'
                        }`}
                      >
                        {needsSupp ? '聲明待補充' : '已附 AI 聲明'}
                      </span>
                      <span className="font-label text-label-md text-light-on-surface truncate">
                        {item.studentName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-light-on-surface-variant shrink-0">
                      <span className="font-body text-body-sm tabular-nums">{item.submitTime}</span>
                      <Icon name="chevron_right" className="text-title-md" />
                    </div>
                  </header>

                  <h3 className="font-title text-title-md text-light-on-surface">
                    主題：{item.title}（{item.wordCount}）
                  </h3>

                  <div
                    className={`rounded-sm p-3 flex flex-col gap-1 ${
                      needsSupp ? 'bg-light-error-container/25 border border-warning/20' : 'bg-light-surface-container-low'
                    }`}
                  >
                    <span
                      className={`font-label text-label-sm ${needsSupp ? 'text-warning' : 'text-light-primary'}`}
                    >
                      {item.systemAlertTitle || '學生 AI 使用聲明'}
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant">{item.declarationSummary}</p>
                  </div>

                  <footer className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {item.deptId.split(' · ')[0]} · 點擊檢視全文與 AI 紀錄
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(item);
                      }}
                      className={`px-4 py-1.5 rounded-full font-label text-label-md shrink-0 cursor-pointer ${
                        needsSupp
                          ? 'bg-lavender-soft text-warning border border-warning/25'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      {needsSupp ? '提醒補充' : '前往批閱'}
                    </button>
                  </footer>
                </article>
              );
            })}
          </section>
        )}

        {/* Graded Assignments */}
        {gradedList.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">已評分作業</h2>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {gradedList.length} 份
              </span>
            </div>

            {gradedList.map((item) => (
              <article
                key={item.id}
                onClick={() => openModal(item)}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm hover:border-light-primary/50 transition-colors cursor-pointer"
              >
                <header className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-success border border-success/20 font-label text-label-sm">
                      已評分通過
                    </span>
                    <span className="font-display text-title-md text-light-primary tabular-nums">{item.score} 分</span>
                  </div>
                  <div className="flex items-center gap-1 text-light-on-surface-variant">
                    <span className="font-body text-body-sm">
                      {item.studentName} · {item.submitTime}
                    </span>
                    <Icon name="chevron_right" className="text-title-md" />
                  </div>
                </header>

                <h3 className="font-title text-title-md text-light-on-surface">
                  主題：{item.title}（{item.wordCount}）
                </h3>

                <div className="bg-light-surface-container-low rounded-sm p-3 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-light-primary">教師回饋 · 陳教授</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">查看作業內容</span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{item.feedback}</p>
                </div>
              </article>
            ))}
          </section>
        )}

        {filtered.length === 0 && (
          <p className="text-center font-body text-body-sm text-light-on-surface-variant py-8">
            沒有符合篩選條件的作業。
          </p>
        )}
      </main>

      {/* Grading Detail Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl p-5 flex flex-col gap-4 shadow-xl border border-light-outline-variant/50 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm">
                    {active.declarationStatus === 'needs_supplement' ? '聲明待補充' : '已附 AI 聲明'}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {active.studentName} · {active.submitTime}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">{active.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="關閉"
                className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant cursor-pointer shrink-0"
              >
                <Icon name="close" className="text-title-lg" />
              </button>
            </header>

            <div className="grid grid-cols-3 gap-2">
              <div className="bg-light-surface-container-low rounded-sm p-2.5">
                <span className="font-body text-label-sm text-light-on-surface-variant">系級學號</span>
                <p className="font-label text-label-md text-light-on-surface mt-0.5">{active.deptId}</p>
              </div>
              <div className="bg-light-surface-container-low rounded-sm p-2.5">
                <span className="font-body text-label-sm text-light-on-surface-variant">字數與繳交</span>
                <p className="font-label text-label-md text-light-on-surface mt-0.5">{active.wordCount}</p>
              </div>
              <div className="bg-light-surface-container-low rounded-sm p-2.5">
                <span className="font-body text-label-sm text-light-on-surface-variant">AI 輔助比例</span>
                <p className="font-label text-label-md text-light-primary mt-0.5">{active.aiRatio}</p>
              </div>
            </div>

            <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-2 text-body-sm">
              <span className="font-label text-label-md text-light-on-surface">作業內文節錄與章節結構</span>
              <p className="text-light-on-surface-variant leading-relaxed">{active.excerpt}</p>
              <ul className="space-y-1 text-light-on-surface">
                {active.outline.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="bg-lavender-soft/60 border border-light-outline-variant/50 rounded-sm p-3.5 flex flex-col gap-1.5 text-body-sm">
              <div className="flex items-center gap-1.5 text-light-primary font-label text-label-md">
                <Icon name="verified" className="text-title-md" />
                <span>AI 使用聲明與文獻查證紀錄</span>
              </div>
              <p className="text-light-on-surface">{active.declarationSummary}</p>
              <p className="text-light-on-surface-variant">{active.verification}</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="grade-score" className="font-label text-label-md text-light-on-surface">
                作業評分（0–100 分）
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="grade-score"
                  type="number"
                  min={0}
                  max={100}
                  value={scoreInput}
                  onChange={(e) => setScoreInput(e.target.value)}
                  className="w-28 rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-display text-title-md tabular-nums focus:border-light-primary focus:outline-none"
                />
                <span className="font-body text-body-md text-light-on-surface-variant">分</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">快速回饋標籤（點擊帶入）</span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() =>
                      setFeedbackInput((prev) => (prev ? `${prev}；${tag}` : `${tag}，請持續保持良好的查證習慣。`))
                    }
                    className="px-3 py-1 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm hover:bg-lavender-tint cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="grade-feedback" className="font-label text-label-md text-light-on-surface">
                教師回饋
              </label>
              <textarea
                id="grade-feedback"
                rows={3}
                value={feedbackInput}
                onChange={(e) => setFeedbackInput(e.target.value)}
                placeholder="輸入對學生論點與 AI 使用聲明的具體建議..."
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setActive(null)}
                className="px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
              >
                <Icon name="check_circle" className="text-title-md" />
                <span>儲存評分與回饋</span>
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
