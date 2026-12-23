import { useMemo, useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { CampusEvent, EventCategory, RouteId } from '../types';

interface CampusEventsPageProps {
  events: CampusEvent[];
  onBack: () => void;
  onToggleRegister: (eventId: string) => void;
  onNavigate: (route: RouteId) => void;
  onToast: (msg: string) => void;
}

const CAT_FILTERS: { id: 'all' | EventCategory; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'workshop', label: '工作坊' },
  { id: 'forum', label: '座談會' },
  { id: 'lecture', label: '實戰講座' },
  { id: 'ethics', label: '學術倫理' },
];

export function CampusEventsPage({
  events,
  onBack,
  onToggleRegister,
  onNavigate,
  onToast,
}: CampusEventsPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | EventCategory>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const publishedEvents = useMemo(
    () => events.filter((e) => e.status === 'open' && !e.studentCheckedIn),
    [events]
  );

  const myRegistered = useMemo(() => events.filter((e) => e.studentRegistered), [events]);

  const query = search.trim().toLowerCase();

  const filtered = useMemo(() => {
    return publishedEvents
      .filter((e) => !e.ticketCode && !e.studentCheckedIn)
      .filter((e) => (category === 'all' ? true : e.category === category))
      .filter((e) =>
        query
          ? `${e.title} ${e.location} ${e.speaker || ''} ${e.description}`.toLowerCase().includes(query)
          : true
      );
  }, [publishedEvents, category, query]);

  const featured = filtered.find((e) => e.featured) || null;
  const upcoming = filtered.filter((e) => e.id !== featured?.id);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleRegister = (evt: CampusEvent) => {
    onToggleRegister(evt.id);
    onToast(evt.studentRegistered ? `已取消報名：${evt.title}` : `報名成功：${evt.title}`);
  };

  return (
    <>
      <SubHeader
        title="校園活動專區"
        subtitle="AI 主題座談會 · 數位素養講座"
        onBack={onBack}
        backLabel="返回首頁"
        rightSlot={
          <a
            href="#registered-events-heading"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-lavender-soft text-light-primary font-label text-label-md tabular-nums whitespace-nowrap"
          >
            <Icon name="event_available" className="text-title-md" />
            <span>已報 {myRegistered.length}</span>
          </a>
        }
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {/* Search & Filter */}
        <section className="flex flex-col gap-3">
          <div className="relative">
            <Icon
              name="search"
              className="text-title-lg text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜尋活動名稱、主講人或地點..."
              aria-label="搜尋活動名稱、主講人或地點"
              className="w-full rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest pl-10 pr-4 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CAT_FILTERS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  category === cat.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                {cat.label}
                {cat.id === 'all' ? ` (${publishedEvents.filter((e) => !e.ticketCode).length})` : ''}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Event */}
        {featured && (
          <article className="bg-light-surface-container-lowest border border-light-primary/35 rounded-md p-5 flex flex-col gap-3.5 shadow-sm">
            <header className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                近期焦點 · {featured.categoryLabel}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {featured.dateTime}
              </span>
            </header>

            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-headline-md text-light-on-surface">{featured.title}</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">{featured.description}</p>
            </div>

            <div className="flex flex-col gap-1.5 text-body-sm text-light-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <Icon name="location_on" className="text-title-md text-light-primary shrink-0" />
                <span className="tabular-nums">
                  {featured.location} ·{' '}
                  {featured.capacity !== null
                    ? `尚餘 ${Math.max(0, featured.capacity - featured.registeredCount)} / ${featured.capacity} 名`
                    : '不限名額'}
                </span>
              </div>
              {featured.speaker && (
                <div className="flex items-center gap-1.5">
                  <Icon name="person" className="text-title-md text-light-primary shrink-0" />
                  <span>
                    主講：{featured.speaker}
                    {featured.credit ? ` · ${featured.credit}` : ''}
                  </span>
                </div>
              )}
            </div>

            {expandedIds.includes(featured.id) && (
              <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-2 text-body-sm">
                <span className="font-label text-label-md text-light-primary">活動議程與課前準備</span>
                {featured.agenda && (
                  <ul className="list-disc pl-4 text-light-on-surface-variant space-y-1">
                    {featured.agenda.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                )}
                {featured.prepNote && <p className="text-light-on-surface">{featured.prepNote}</p>}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => toggleExpand(featured.id)}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md hover:bg-lavender-tint cursor-pointer"
              >
                <span>活動詳情</span>
                <Icon
                  name={expandedIds.includes(featured.id) ? 'expand_less' : 'expand_more'}
                  className="text-title-md"
                />
              </button>
              <button
                type="button"
                onClick={() => handleRegister(featured)}
                className={`px-5 py-2 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                  featured.studentRegistered
                    ? 'bg-light-surface-container-low text-success border border-success/30'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                {featured.studentRegistered ? '已報名（取消）' : '立即報名'}
              </button>
            </div>
          </article>
        )}

        {/* Upcoming Events List */}
        <section aria-labelledby="upcoming-events-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="upcoming-events-heading" className="font-headline text-title-lg text-light-on-surface">
              近期活動
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {upcoming.length} 場
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {upcoming.map((evt) => {
              const isOpen = expandedIds.includes(evt.id);
              const seatsLeft = evt.capacity !== null ? Math.max(0, evt.capacity - evt.registeredCount) : null;
              return (
                <article
                  key={evt.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col gap-3 shadow-sm"
                >
                  <header className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                      {evt.categoryLabel}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {evt.dateTime}
                    </span>
                  </header>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-light-on-surface">{evt.title}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {evt.location} ·{' '}
                      {seatsLeft !== null
                        ? `尚餘 ${seatsLeft} / ${evt.capacity} 名${seatsLeft <= 6 ? '（即將額滿）' : ''}`
                        : '不限名額'}
                    </p>
                  </div>

                  {isOpen && (
                    <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-2 text-body-sm">
                      <p className="text-light-on-surface-variant">{evt.description}</p>
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        {evt.credit && <span className="text-light-primary font-label text-label-sm">{evt.credit}</span>}
                        {evt.category === 'forum' && (
                          <button
                            type="button"
                            onClick={() => onNavigate('dialogue')}
                            className="font-label text-label-sm text-light-primary underline cursor-pointer"
                          >
                            先送出匿名問題
                          </button>
                        )}
                        {evt.category === 'ethics' && (
                          <button
                            type="button"
                            onClick={() => onNavigate('guidelines')}
                            className="font-label text-label-sm text-light-primary underline cursor-pointer"
                          >
                            查看 AI 使用指引
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <footer className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleExpand(evt.id)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md hover:bg-lavender-tint cursor-pointer"
                    >
                      <span>活動詳情</span>
                      <Icon name={isOpen ? 'expand_less' : 'expand_more'} className="text-title-md" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRegister(evt)}
                      className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                        evt.studentRegistered
                          ? 'bg-light-surface-container-low text-success border border-success/30'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      {evt.studentRegistered ? '已報名' : '報名參加'}
                    </button>
                  </footer>
                </article>
              );
            })}

            {upcoming.length === 0 && !featured && (
              <p className="text-center font-body text-body-sm text-light-on-surface-variant py-6">
                目前沒有符合搜尋或分類條件的活動。
              </p>
            )}
          </div>
        </section>

        {/* My Registrations */}
        <section aria-labelledby="registered-events-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="registered-events-heading" className="font-headline text-title-lg text-light-on-surface">
              我的報名
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {myRegistered.length} 場
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {myRegistered.map((evt) => (
              <article
                key={evt.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col gap-2.5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {evt.dateTime} · {evt.location}
                    </span>
                    <h3 className="font-title text-title-md text-light-on-surface">{evt.title}</h3>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                      evt.studentCheckedIn
                        ? 'bg-light-surface-container-low text-success border border-success/20'
                        : 'bg-lavender-soft text-light-primary'
                    }`}
                  >
                    {evt.studentCheckedIn ? '已簽到' : '已報名'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/40">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {evt.studentCheckedIn
                      ? `已完成簽到 · ${evt.credit || '已認列時數'}`
                      : `報到序號 ${evt.ticketCode || '#A204'} · 現場掃碼簽到`}
                  </span>
                  {evt.studentCheckedIn ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('growth')}
                      className="font-label text-label-sm text-light-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      查看成長紀錄
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleRegister(evt)}
                      className="font-label text-label-sm text-warning hover:underline cursor-pointer whitespace-nowrap"
                    >
                      取消報名
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
