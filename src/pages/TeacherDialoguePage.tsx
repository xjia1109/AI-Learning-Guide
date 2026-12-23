import { useMemo, useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { DialogueQuestion } from '../types';

interface TeacherDialoguePageProps {
  questions: DialogueQuestion[];
  onBack: () => void;
  onReply: (postId: string, replyContent: string) => void;
  onToast: (msg: string) => void;
}

const QUICK_REPLIES = [
  { label: '符合規範', text: '這樣的使用方式符合本課程規範，請於報告末段簡短標示工具名稱與輔助範圍即可。' },
  { label: '須查證原始來源', text: '請務必回到 Google Scholar 或圖書館資料庫核對原始文獻與 DOI，切勿直接引用 AI 生成書目。' },
  { label: '先獨立思考', text: '建議先手寫 10 分鐘自己的大綱與疑問，再請 AI 檢查邏輯盲點，能有效降低依賴焦慮。' },
];

export function TeacherDialoguePage({ questions, onBack, onReply, onToast }: TeacherDialoguePageProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'answered'>('all');
  const [active, setActive] = useState<DialogueQuestion | null>(null);
  const [replyText, setReplyText] = useState('');

  const qaList = useMemo(() => questions.filter((q) => q.type === 'teacher_qa'), [questions]);
  const pendingCount = qaList.filter((q) => q.status === 'pending').length;
  const answeredCount = qaList.filter((q) => q.status === 'answered').length;

  const query = search.trim().toLowerCase();
  const filtered = useMemo(() => {
    return qaList
      .filter((q) => (filter === 'all' ? true : q.status === filter))
      .filter((q) =>
        query
          ? `${q.content} ${q.replyContent || ''} ${q.author} ${q.category}`.toLowerCase().includes(query)
          : true
      );
  }, [qaList, filter, query]);

  const pendingItems = filtered.filter((q) => q.status === 'pending');
  const answeredItems = filtered.filter((q) => q.status === 'answered');

  const handleSend = () => {
    if (!active || !replyText.trim()) return;
    onReply(active.id, replyText.trim());
    onToast('回覆已送出並同步推播至匿名問答區');
    setActive(null);
    setReplyText('');
  };

  return (
    <>
      <SubHeader
        title="教師端師生對話"
        subtitle="回覆將同步推播至匿名問答專區"
        onBack={onBack}
        backLabel="返回教師端總覽"
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {/* Weekly Anonymous Activity Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
          <header className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-title text-title-md text-light-on-surface">本週匿名提問動態</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                共 {qaList.length} 則提問 · {pendingCount} 則待回覆
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md tabular-nums">
              已回覆 {answeredCount}
            </span>
          </header>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            所有回覆將同步推播至匿名問答專區供全班參考。
          </p>
        </article>

        {/* Search & Filters */}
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
              placeholder="搜尋匿名提問內容或分類..."
              className="w-full rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest pl-10 pr-4 py-2.5 font-body text-body-sm focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: 'all' as const, label: `全部 ${qaList.length}` },
              { id: 'pending' as const, label: `待回覆 ${pendingCount}` },
              { id: 'answered' as const, label: `已回覆 ${answeredCount}` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md tabular-nums transition-colors cursor-pointer ${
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

        {/* Pending Queue */}
        {pendingItems.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">待回覆匿名提問</h2>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {pendingItems.length} 則
              </span>
            </div>

            {pendingItems.map((q) => (
              <article
                key={q.id}
                onClick={() => {
                  setActive(q);
                  setReplyText('');
                }}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm hover:border-light-primary/50 cursor-pointer"
              >
                <header className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm">
                      {q.category}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">{q.author}</span>
                  </div>
                  <div className="flex items-center gap-1 text-light-on-surface-variant">
                    <span className="font-body text-body-sm tabular-nums">{q.timeAgo}</span>
                    <Icon name="chevron_right" className="text-title-md" />
                  </div>
                </header>
                <p className="font-body text-body-md text-light-on-surface">{q.content}</p>
                <footer className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/40">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    回覆將同步推播至匿名問答區
                  </span>
                  <span className="font-label text-label-md text-light-primary">前往回覆</span>
                </footer>
              </article>
            ))}
          </section>
        )}

        {/* Answered List */}
        {answeredItems.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">近期已回覆問答</h2>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {answeredItems.length} 則
              </span>
            </div>

            {answeredItems.map((q) => (
              <article
                key={q.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm"
              >
                <header className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-success border border-success/20 font-label text-label-sm">
                      已回覆
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">{q.author}</span>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {q.timeAgo}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface">{q.content}</p>
                <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-primary">教師回覆 · 陳教授</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{q.replyContent}</p>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {/* Reply Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl p-5 flex flex-col gap-4 shadow-xl border border-light-outline-variant/50"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm">
                    {active.category}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {active.author} · {active.timeAgo}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">匿名提問內容與教師回覆</h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="關閉"
                className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant cursor-pointer"
              >
                <Icon name="close" className="text-title-lg" />
              </button>
            </header>

            <div className="bg-light-surface-container-low rounded-sm p-3.5">
              <span className="font-label text-label-sm text-light-primary">學生提問</span>
              <p className="font-body text-body-md text-light-on-surface mt-1">{active.content}</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">常用回覆建議（點擊帶入）</span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr.label}
                    type="button"
                    onClick={() => setReplyText(qr.text)}
                    className="px-3 py-1 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm hover:bg-lavender-tint cursor-pointer"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="teacher-reply-input" className="font-label text-label-md text-light-on-surface">
                教師回覆（將同步推播至匿名問答區）
              </label>
              <textarea
                id="teacher-reply-input"
                rows={4}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="輸入給學生的具體回覆與建議..."
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setActive(null)}
                className="px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleSend}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
              >
                <Icon name="send" className="text-title-md" />
                <span>送出教師回覆</span>
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
