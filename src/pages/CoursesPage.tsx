import { Icon } from '../components/Icon';
import { CourseUnit, RouteId, StudentSubmissionRecord } from '../types';

interface CoursesPageProps {
  units: CourseUnit[];
  unreadRepliesCount: number;
  studentSubmission: StudentSubmissionRecord;
  onNavigate: (route: RouteId, unitId?: number) => void;
  onOpenNotifications: () => void;
}

export function CoursesPage({
  units,
  unreadRepliesCount,
  studentSubmission,
  onNavigate,
  onOpenNotifications,
}: CoursesPageProps) {
  const completedCount = units.filter((u) => u.status === 'completed').length;
  const totalCount = units.length;
  const pct = Math.round((completedCount / totalCount) * 100);
  const featuredUnit = units.find((u) => u.id === 2) || units[0];
  const restUnits = units.filter((u) => u.id !== featuredUnit.id);

  return (
    <>
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/30 px-page-margin py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-md bg-lavender-soft flex items-center justify-center text-light-primary border border-light-outline-variant/40 shrink-0">
            <Icon name="psychology" className="text-headline-md" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-title-lg text-light-on-surface leading-tight truncate">精選課程單元</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">
              建立正確 AI 素養 · 自主學習路徑
            </p>
          </div>
        </div>
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="查看教師最新回覆"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft hover:text-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <Icon name="notifications" className="text-title-lg" />
          </button>
          {unreadRepliesCount > 0 && (
            <span className="absolute top-1.5 right-1.5 inline-block w-2 h-2 rounded-full bg-light-primary" />
          )}
        </div>
      </header>

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {/* Progress Summary */}
        <section aria-labelledby="course-overview-heading">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h2 id="course-overview-heading" className="font-title text-title-md text-light-on-surface">
                  學習總覽
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  已完成 {completedCount}/{totalCount} 個核心單元 · 持續累積中
                </p>
              </div>
              <span className="font-display text-headline-md text-light-primary tabular-nums">{pct}%</span>
            </div>
            <div
              className="w-full h-2.5 rounded-full bg-lavender-soft overflow-hidden"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </article>
        </section>

        {/* Assignment Banner */}
        <button
          type="button"
          onClick={() => onNavigate('assignment-submit')}
          className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-center justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 transition-colors duration-state-change cursor-pointer shadow-sm"
        >
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full ${
                  studentSubmission.submitted
                    ? 'bg-light-surface-container-low text-success border border-success/20'
                    : 'bg-lavender-soft text-light-primary'
                }`}
              >
                <span className="font-label text-label-sm whitespace-nowrap">
                  {studentSubmission.submitted ? '已繳交' : '作業待繳交'}
                </span>
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {studentSubmission.submitted ? studentSubmission.submittedAt : '截止 12/18'}
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">期末報告初稿與 AI 使用聲明</h3>
          </div>
          <Icon
            name={studentSubmission.submitted ? 'check_circle' : 'upload_file'}
            className={`text-title-lg shrink-0 ${
              studentSubmission.submitted ? 'text-success' : 'text-light-primary'
            }`}
          />
        </button>

        {/* Course Units List */}
        <section aria-labelledby="units-list-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="units-list-heading" className="font-headline text-title-lg text-light-on-surface">
              學習單元
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              共 {totalCount} 個單元
            </span>
          </div>

          {/* Highlighted In-Progress Unit */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3.5 shadow-sm">
            <header className="flex items-center justify-between gap-2 flex-wrap">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full ${
                  featuredUnit.status === 'completed'
                    ? 'bg-light-surface-container-low text-success border border-success/20'
                    : 'bg-lavender-soft text-light-primary'
                }`}
              >
                <span className="font-label text-label-md tabular-nums">
                  {featuredUnit.status === 'completed' ? '已完成 · 100%' : `進行中 · ${featuredUnit.progress}%`}
                </span>
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                單元 {featuredUnit.id} · {featuredUnit.duration}
              </span>
            </header>
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-light-on-surface">{featuredUnit.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">{featuredUnit.description}</p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-lavender-soft text-light-primary border border-light-outline-variant hover:bg-lavender-tint transition-colors duration-state-change cursor-pointer font-label text-label-md"
              >
                <Icon name="quiz" className="text-title-md" />
                <span>隨堂測驗</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('unit-detail', featuredUnit.id)}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer font-label text-label-md"
              >
                <Icon name="play_arrow" className="text-title-md" />
                <span>繼續單元</span>
              </button>
            </div>
          </article>

          {/* Remaining 15 units */}
          <div className="flex flex-col gap-2.5">
            {restUnits.map((unit) => (
              <button
                key={unit.id}
                type="button"
                onClick={() => onNavigate('unit-detail', unit.id)}
                className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-center justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 transition-colors duration-state-change cursor-pointer"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full font-label text-label-sm ${
                        unit.status === 'completed'
                          ? 'bg-light-surface-container-low text-success border border-success/20'
                          : unit.status === 'in_progress'
                          ? 'bg-lavender-soft text-light-primary'
                          : 'bg-light-surface-container text-light-on-surface-variant'
                      }`}
                    >
                      {unit.status === 'completed' ? '已完成' : unit.status === 'in_progress' ? '進行中' : '未開始'}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {unit.duration}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface truncate">{unit.title}</h3>
                </div>
                <Icon
                  name={unit.status === 'completed' ? 'check_circle' : 'arrow_forward'}
                  className={`text-title-lg shrink-0 ${
                    unit.status === 'completed' ? 'text-success' : 'text-light-primary'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
