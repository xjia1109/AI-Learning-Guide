import { useMemo, useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { CampusEvent, EventPublishStatus, RouteId } from '../types';

interface TeacherEventsPageProps {
  events: CampusEvent[];
  onBack: () => void;
  onNavigate: (route: RouteId) => void;
  onUpdateEvent: (
    eventId: string,
    patch: Partial<Pick<CampusEvent, 'capacity' | 'status' | 'location' | 'dateTime'>>
  ) => void;
  onToast: (msg: string) => void;
}

const STATUS_LABELS: Record<EventPublishStatus, string> = {
  open: '開放報名中',
  paused: '已暫停報名',
  draft: '草稿中',
};

export function TeacherEventsPage({
  events,
  onBack,
  onNavigate,
  onUpdateEvent,
  onToast,
}: TeacherEventsPageProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EventPublishStatus>('all');
  const [active, setActive] = useState<CampusEvent | null>(null);
  const [editCap, setEditCap] = useState('');
  const [editStatus, setEditStatus] = useState<EventPublishStatus>('open');

  // Exclude student-only historical ticket records from teacher management list
  const managedEvents = useMemo(() => events.filter((e) => !e.studentCheckedIn && !e.ticketCode), [events]);

  const counts = useMemo(() => {
    return {
      all: managedEvents.length,
      open: managedEvents.filter((e) => e.status === 'open').length,
      draft: managedEvents.filter((e) => e.status === 'draft').length,
      paused: managedEvents.filter((e) => e.status === 'paused').length,
    };
  }, [managedEvents]);

  const query = search.trim().toLowerCase();
  const filtered = useMemo(() => {
    return managedEvents
      .filter((e) => (statusFilter === 'all' ? true : e.status === statusFilter))
      .filter((e) => (query ? `${e.title} ${e.location} ${e.categoryLabel}`.toLowerCase().includes(query) : true));
  }, [managedEvents, statusFilter, query]);

  const openModal = (evt: CampusEvent) => {
    setActive(evt);
    setEditCap(evt.capacity !== null ? String(evt.capacity) : '50');
    setEditStatus(evt.status);
  };

  const handleSave = () => {
    if (!active) return;
    onUpdateEvent(active.id, {
      capacity: Math.max(active.registeredCount, Number(editCap) || 50),
      status: editStatus,
    });
    onToast(`已更新活動設定：${active.title}`);
    setActive(null);
  };

  return (
    <>
      <SubHeader
        title="教師端活動管理"
        subtitle="座談與工作坊 · 名額管理"
        onBack={onBack}
        backLabel="返回教師端總覽"
        rightSlot={
          <button
            type="button"
            onClick={() => onNavigate('teacher-event-create')}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
          >
            <Icon name="add" className="text-title-md" />
            <span>新增活動</span>
          </button>
        }
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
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
              placeholder="搜尋活動名稱或地點..."
              className="w-full rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest pl-10 pr-4 py-2.5 font-body text-body-sm focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'all' as const, label: `全部 ${counts.all}` },
              { id: 'open' as const, label: `開放報名中 ${counts.open}` },
              { id: 'draft' as const, label: `草稿中 ${counts.draft}` },
              { id: 'paused' as const, label: `已暫停 ${counts.paused}` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 tabular-nums transition-colors cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-light-on-surface">學期活動列表</h2>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {filtered.length} 場
            </span>
          </div>

          {filtered.map((evt) => (
            <article
              key={evt.id}
              onClick={() => openModal(evt)}
              className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm hover:border-light-primary/50 cursor-pointer"
            >
              <header className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                    evt.status === 'open'
                      ? 'bg-lavender-soft text-light-primary'
                      : evt.status === 'draft'
                      ? 'bg-light-surface-container text-light-on-surface-variant'
                      : 'bg-light-surface-container-low text-warning border border-warning/25'
                  }`}
                >
                  {evt.featured ? '近期焦點' : evt.categoryLabel}
                </span>
                <div className="flex items-center gap-1 text-light-on-surface-variant">
                  <span className="font-body text-body-sm tabular-nums">{evt.dateTime}</span>
                  <Icon name="chevron_right" className="text-title-md" />
                </div>
              </header>

              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">{evt.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {evt.location}
                  {evt.speaker ? ` · 主講：${evt.speaker}` : ''}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/40">
                <span className="font-body text-body-sm text-light-on-surface tabular-nums">
                  已報名 {evt.registeredCount} / {evt.capacity !== null ? `${evt.capacity} 人` : '不限'}
                </span>
                {evt.status === 'draft' ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onUpdateEvent(evt.id, { status: 'open' });
                      onToast(`已公開活動：${evt.title}`);
                    }}
                    className="px-3.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm cursor-pointer"
                  >
                    立即開放報名
                  </button>
                ) : (
                  <span
                    className={`font-label text-label-sm ${
                      evt.status === 'open' ? 'text-success' : 'text-warning'
                    }`}
                  >
                    {STATUS_LABELS[evt.status]}
                  </span>
                )}
              </footer>
            </article>
          ))}

          {filtered.length === 0 && (
            <p className="text-center font-body text-body-sm text-light-on-surface-variant py-8">
              目前沒有符合搜尋或篩選條件的活動。
            </p>
          )}
        </section>
      </main>

      {/* Event Edit Modal */}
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
                    {active.categoryLabel}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {active.dateTime}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">活動詳情與名額管理</h3>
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

            <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1 text-body-sm">
              <span className="font-label text-label-sm text-light-primary">地點與備註</span>
              <p className="text-light-on-surface font-medium">{active.title}</p>
              <p className="text-light-on-surface-variant">{active.location}</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="evt-cap" className="font-label text-label-md text-light-on-surface">
                開放名額（目前已有 {active.registeredCount} 人報名）
              </label>
              <input
                id="evt-cap"
                type="number"
                min={active.registeredCount}
                value={editCap}
                onChange={(e) => setEditCap(e.target.value)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md tabular-nums focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="evt-status" className="font-label text-label-md text-light-on-surface">
                報名狀態
              </label>
              <select
                id="evt-status"
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as EventPublishStatus)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
              >
                <option value="open">開放報名中</option>
                <option value="paused">已暫停報名</option>
                <option value="draft">草稿中</option>
              </select>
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
                <Icon name="check" className="text-title-md" />
                <span>儲存設定</span>
              </button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
