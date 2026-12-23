import { FormEvent, useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { EventCategory, RouteId } from '../types';

interface TeacherCreateEventPageProps {
  onBack: () => void;
  onCreate: (payload: {
    title: string;
    category: EventCategory;
    dateTime: string;
    location: string;
    capacity: number;
    description: string;
  }) => void;
  onNavigate: (route: RouteId) => void;
  onPreviewStudent: () => void;
  onToast: (msg: string) => void;
}

const CAT_LABELS: Record<EventCategory, string> = {
  workshop: '工作坊',
  forum: '師生座談會',
  lecture: '實戰講座',
  ethics: '學術倫理',
};

export function TeacherCreateEventPage({
  onBack,
  onCreate,
  onNavigate,
  onPreviewStudent,
  onToast,
}: TeacherCreateEventPageProps) {
  const [title, setTitle] = useState('期末報告查證與 AI 聲明實作');
  const [category, setCategory] = useState<EventCategory>('workshop');
  const [capacity, setCapacity] = useState('50');
  const [dateTime, setDateTime] = useState('12/29 (二) 14:00');
  const [location, setLocation] = useState('圖書館 B1 創新沙龍');
  const [description, setDescription] = useState(
    '現場帶領同學演練期末報告文獻查證流程，並示範如何撰寫透明且具體的 AI 使用聲明。'
  );
  const [published, setPublished] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({
      title: title.trim(),
      category,
      dateTime: dateTime.trim() || '12/29 (二) 14:00',
      location: location.trim() || '圖書館 B1 創新沙龍',
      capacity: Math.max(10, Number(capacity) || 50),
      description: description.trim(),
    });
    setPublished(true);
    onToast('活動已發布並同步至學生端');
  };

  return (
    <>
      <SubHeader
        title="新增校園活動"
        subtitle="發布後同步顯示於教師與學生端"
        onBack={onBack}
        backLabel="返回活動管理"
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {published && (
          <article className="bg-light-surface-container-lowest border border-success/25 rounded-md p-5 flex flex-col gap-3.5 shadow-sm">
            <div className="flex items-start gap-3">
              <Icon name="check_circle" className="text-headline-md text-success shrink-0" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-title text-title-md text-light-on-surface">活動已發布並同步</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  已加入學期活動列表與學生端校園活動專區，學生現在即可報名參加。
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('teacher-events')}
                className="px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md cursor-pointer"
              >
                查看活動管理
              </button>
              <button
                type="button"
                onClick={onPreviewStudent}
                className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
              >
                預覽學生端
              </button>
            </div>
          </article>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm"
        >
          <h2 className="font-title text-title-md text-light-on-surface">活動基本資訊</h2>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-evt-title" className="font-label text-label-md text-light-on-surface">
              活動名稱
            </label>
            <input
              id="new-evt-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-evt-cat" className="font-label text-label-md text-light-on-surface">
                活動分類
              </label>
              <select
                id="new-evt-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 font-body text-body-sm focus:border-light-primary focus:outline-none"
              >
                <option value="workshop">工作坊</option>
                <option value="forum">師生座談會</option>
                <option value="lecture">實戰講座</option>
                <option value="ethics">學術倫理</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="new-evt-cap" className="font-label text-label-md text-light-on-surface">
                開放名額
              </label>
              <input
                id="new-evt-cap"
                type="number"
                min={10}
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2.5 font-body text-body-sm tabular-nums focus:border-light-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-evt-time" className="font-label text-label-md text-light-on-surface">
              活動時間
            </label>
            <input
              id="new-evt-time"
              type="text"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-evt-loc" className="font-label text-label-md text-light-on-surface">
              活動地點
            </label>
            <input
              id="new-evt-loc"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="new-evt-desc" className="font-label text-label-md text-light-on-surface">
              活動簡介與議程重點
            </label>
            <textarea
              id="new-evt-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onBack}
              className="px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md cursor-pointer"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
            >
              發布並同步
            </button>
          </div>
        </form>

        {/* Live Student Preview */}
        <section aria-labelledby="preview-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="preview-heading" className="font-headline text-title-lg text-light-on-surface">
              學生端顯示預覽
            </h2>
            <span className="font-label text-label-sm text-light-primary">即時連動</span>
          </div>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-2.5 shadow-sm">
            <header className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm">
                {CAT_LABELS[category]}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">{dateTime}</span>
            </header>
            <h3 className="font-title text-title-md text-light-on-surface">{title || '未命名活動'}</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {location || '尚未填寫地點'} · 尚餘 {capacity || 0} / {capacity || 0} 名
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">{description}</p>
          </article>
        </section>
      </main>
    </>
  );
}
