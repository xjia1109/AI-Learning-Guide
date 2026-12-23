import { FormEvent, useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { GROWTH_MILESTONES, GROWTH_WEEKLY_BARS } from '../data/seedData';
import { GrowthLogEntry, GrowthUsageMode } from '../types';

interface GrowthLogPageProps {
  logs: GrowthLogEntry[];
  unreadRepliesCount: number;
  onAddLog: (payload: { mode: GrowthUsageMode; note: string }) => void;
  onUpdateLog: (id: string, note: string, mode: GrowthUsageMode) => void;
  onOpenNotifications: () => void;
  onToast: (msg: string) => void;
}

const MODE_FILTERS: ('all' | GrowthUsageMode)[] = ['all', '僅整理大綱', '反問引導', '完全獨立'];

export function GrowthLogPage({
  logs,
  unreadRepliesCount,
  onAddLog,
  onUpdateLog,
  onOpenNotifications,
  onToast,
}: GrowthLogPageProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [newMode, setNewMode] = useState<GrowthUsageMode>('僅整理大綱');
  const [newNote, setNewNote] = useState('');
  const [filter, setFilter] = useState<(typeof MODE_FILTERS)[number]>('all');
  const [selectedLog, setSelectedLog] = useState<GrowthLogEntry | null>(null);
  const [editNote, setEditNote] = useState('');
  const [editMode, setEditMode] = useState<GrowthUsageMode>('僅整理大綱');

  const avgAutonomy = useMemo(() => {
    if (!logs.length) return 76;
    const sum = logs.reduce((acc, item) => acc + item.autonomy, 0);
    return Math.round(sum / logs.length);
  }, [logs]);

  const filteredLogs = useMemo(() => {
    return filter === 'all' ? logs : logs.filter((l) => l.mode === filter);
  }, [logs, filter]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    onAddLog({ mode: newMode, note: newNote.trim() });
    setNewNote('');
    setFormOpen(false);
    onToast('已新增今日 AI 使用心得');
  };

  const openDetail = (log: GrowthLogEntry) => {
    setSelectedLog(log);
    setEditNote(log.note);
    setEditMode(log.mode);
  };

  const handleSaveEdit = () => {
    if (!selectedLog) return;
    onUpdateLog(selectedLog.id, editNote.trim() || selectedLog.note, editMode);
    setSelectedLog(null);
    onToast('已儲存心得修改');
  };

  return (
    <>
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/30 px-page-margin py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-md bg-lavender-soft flex items-center justify-center text-light-primary border border-light-outline-variant/40 shrink-0">
            <Icon name="psychology" className="text-headline-md" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-title-lg text-light-on-surface leading-tight truncate">個人成長紀錄</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              檢視 AI 使用習慣 · 培養自主思考
            </p>
          </div>
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="查看教師最新回覆"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft hover:text-light-primary transition-colors cursor-pointer"
          >
            <Icon name="notifications" className="text-title-lg" />
          </button>
          {unreadRepliesCount > 0 && (
            <span className="absolute top-1.5 right-1.5 inline-block w-2 h-2 rounded-full bg-light-primary" />
          )}
        </div>
      </header>

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {/* Weekly Balance Overview */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-title-md text-light-on-surface">本週 AI 依賴度檢視</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                近 7 天共記錄 {logs.length} 次學習任務
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-success border border-success/20 font-label text-label-md">
              <Icon name="check_circle" className="text-label-md" />
              <span>自主思考良好</span>
            </span>
          </header>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1">
              <span className="font-body text-body-sm text-light-on-surface-variant">自主完成比例</span>
              <span className="font-display text-display-lg-mobile text-light-primary tabular-nums">
                {avgAutonomy}%
              </span>
            </div>
            <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1">
              <span className="font-body text-body-sm text-light-on-surface-variant">AI 輔助比例</span>
              <span className="font-display text-display-lg-mobile text-light-on-surface tabular-nums">
                {100 - avgAutonomy}%
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface">每日自主思考時數</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">週一至週日</span>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2">
              {GROWTH_WEEKLY_BARS.map((bar) => (
                <div key={bar.day} className="flex flex-col items-center justify-end gap-1.5 h-full">
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-sm bg-light-primary/85 hover:bg-light-primary transition-colors"
                      style={{ height: `${bar.pct}%` }}
                      title={`週${bar.day}：${bar.hours} 小時`}
                    />
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant">{bar.day}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Log Reflection Form Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <h2 className="font-title text-title-md text-light-on-surface">記錄今日 AI 使用心得</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">花 30 秒反思今天如何與 AI 協作</p>
            </div>
            <button
              type="button"
              onClick={() => setFormOpen((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <Icon name="add" className="text-title-md" />
              <span>新增紀錄</span>
            </button>
          </header>

          {formOpen && (
            <form onSubmit={handleAdd} className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant/40">
              <div className="flex flex-col gap-1">
                <label htmlFor="usage-mode" className="font-label text-label-md text-light-on-surface">
                  今日 AI 使用方式
                </label>
                <select
                  id="usage-mode"
                  value={newMode}
                  onChange={(e) => setNewMode(e.target.value as GrowthUsageMode)}
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option value="僅整理大綱">僅整理文獻與大綱</option>
                  <option value="反問引導">用提問引導自己思考</option>
                  <option value="完全獨立">完全獨立完成未用 AI</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="reflection-input" className="font-label text-label-md text-light-on-surface">
                  學習心得筆記
                </label>
                <textarea
                  id="reflection-input"
                  rows={2}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="例如：今天先手寫報告架構，再請 AI 檢查盲點，節奏很穩。"
                  className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  儲存心得
                </button>
              </div>
            </form>
          )}
        </article>

        {/* Reflection Logs List */}
        <section aria-labelledby="logs-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="edit_note" className="text-title-lg text-light-primary" />
              <h2 id="logs-heading" className="font-headline text-title-lg text-light-on-surface">
                心得紀錄
              </h2>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md tabular-nums">
              {filteredLogs.length} 則紀錄
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {MODE_FILTERS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setFilter(m)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filter === m
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                {m === 'all' ? '全部' : m}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            {filteredLogs.map((log) => (
              <button
                key={log.id}
                type="button"
                onClick={() => openDetail(log)}
                className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col gap-2.5 shadow-sm hover:border-light-primary/50 hover:bg-lavender-soft/30 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                    {log.mode}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {log.date} · {log.course}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">{log.note}</p>
                <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                  <span className="tabular-nums">
                    自主比重 {log.autonomy}% · {log.durationMinutes} 分鐘
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-light-primary font-label text-label-sm">
                    <span>查看詳情</span>
                    <Icon name="chevron_right" className="text-title-md" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Milestones */}
        <section aria-labelledby="milestones-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="emoji_events" className="text-title-lg text-light-primary" />
              <h2 id="milestones-heading" className="font-headline text-title-lg text-light-on-surface">
                自主里程碑
              </h2>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {GROWTH_MILESTONES.length} 項里程碑
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {GROWTH_MILESTONES.map((m) => (
              <article
                key={m.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface">{m.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {m.description}
                    {m.progressText ? ` (${m.progressText})` : ''}
                  </p>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                    m.achieved
                      ? 'bg-light-surface-container-low text-success border border-success/20'
                      : 'bg-lavender-soft text-light-primary'
                  }`}
                >
                  {m.achieved ? '已達成' : '進行中'}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Log Detail Modal */}
      {selectedLog && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelectedLog(null)}
        >
          <div
            className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl sm:rounded-xl p-5 flex flex-col gap-4 shadow-xl border border-light-outline-variant/50 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm">
                    {selectedLog.mode}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {selectedLog.date} · {selectedLog.course}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface">學習心得詳情</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                aria-label="關閉"
                className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant hover:text-light-primary cursor-pointer"
              >
                <Icon name="close" className="text-title-lg" />
              </button>
            </header>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-light-surface-container-low rounded-sm p-3">
                <span className="font-body text-body-sm text-light-on-surface-variant">自主思考比重</span>
                <p className="font-display text-headline-md text-light-primary tabular-nums">
                  {selectedLog.autonomy}%
                </p>
              </div>
              <div className="bg-light-surface-container-low rounded-sm p-3">
                <span className="font-body text-body-sm text-light-on-surface-variant">投入時間</span>
                <p className="font-display text-headline-md text-light-on-surface tabular-nums">
                  {selectedLog.durationMinutes} 分鐘
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-body-sm">
              <div className="bg-light-surface-container-low rounded-sm p-3">
                <span className="font-label text-label-sm text-light-primary">AI 協作方式</span>
                <p className="text-light-on-surface mt-0.5">{selectedLog.tool}</p>
              </div>
              <div className="bg-light-surface-container-low rounded-sm p-3">
                <span className="font-label text-label-sm text-light-primary">查證與實作紀錄</span>
                <p className="text-light-on-surface mt-0.5">{selectedLog.verify}</p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="edit-mode" className="font-label text-label-md text-light-on-surface">
                調整使用方式
              </label>
              <select
                id="edit-mode"
                value={editMode}
                onChange={(e) => setEditMode(e.target.value as GrowthUsageMode)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm"
              >
                <option value="僅整理大綱">僅整理文獻與大綱</option>
                <option value="反問引導">用提問引導自己思考</option>
                <option value="完全獨立">完全獨立完成未用 AI</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="edit-note" className="font-label text-label-md text-light-on-surface">
                心得筆記內容
              </label>
              <textarea
                id="edit-note"
                rows={3}
                value={editNote}
                onChange={(e) => setEditNote(e.target.value)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md cursor-pointer"
              >
                關閉
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
              >
                儲存修改
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
