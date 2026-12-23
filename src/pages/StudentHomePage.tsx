import { Icon } from '../components/Icon';
import { MYTH_BUSTING_ITEMS } from '../data/seedData';
import { CourseUnit, RouteId, StudentSubmissionRecord } from '../types';

interface StudentHomePageProps {
  units: CourseUnit[];
  unreadRepliesCount: number;
  studentSubmission: StudentSubmissionRecord;
  onNavigate: (route: RouteId, unitId?: number) => void;
  onLogout: () => void;
  onOpenNotifications: () => void;
}

export function StudentHomePage({
  units,
  unreadRepliesCount,
  studentSubmission,
  onNavigate,
  onLogout,
  onOpenNotifications,
}: StudentHomePageProps) {
  const completedCount = units.filter((u) => u.status === 'completed').length;
  const totalCount = units.length;
  const remainingCount = totalCount - completedCount;
  const progressPct = Math.round((completedCount / totalCount) * 100);
  const featuredUnit = units.find((u) => u.id === 2) || units[0];
  const secondaryUnits = units.filter((u) => u.id !== featuredUnit.id && u.id >= 3);

  return (
    <>
      {/* Top App Header */}
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/30 px-page-margin py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-md bg-lavender-soft flex items-center justify-center text-light-primary border border-light-outline-variant/40 shrink-0">
            <Icon name="psychology" className="text-headline-md" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-title-lg text-light-on-surface leading-tight truncate">AI學習指南</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">午安，同學 · 保持獨立思考</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label="查看教師最新回覆"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <Icon name="notifications" className="text-title-lg" />
            </button>
            {unreadRepliesCount > 0 && (
              <span
                role="status"
                aria-label="有新通知"
                className="absolute top-1.5 right-1.5 inline-block w-2 h-2 rounded-full bg-light-primary"
              />
            )}
          </div>

          <button
            type="button"
            onClick={onLogout}
            aria-label="登出回到登入頁"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <Icon name="logout" className="text-title-lg" />
          </button>
        </div>
      </header>

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-6">
        {/* Section 1: Progress & Self-Reliance Overview */}
        <section aria-labelledby="progress-heading" className="flex flex-col gap-3">
          <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm">
            <header className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h2 id="progress-heading" className="font-title text-title-md text-light-on-surface">
                  本週自主學習進度
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  已完成 {completedCount}/{totalCount} 單元 · 連續 6 天自主思考
                </p>
              </div>
              <span
                role="status"
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-success border border-success/20"
              >
                <Icon name="check_circle" className="text-label-md" />
                <span className="font-label text-label-md whitespace-nowrap">依賴度低</span>
              </span>
            </header>

            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-display-lg-mobile text-light-primary tabular-nums">
                  {progressPct}%
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  距全部完成還差 {remainingCount} 個單元
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-lavender-soft overflow-hidden"
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`本週學習進度 ${progressPct}%`}
              >
                <div
                  className="h-full rounded-full bg-light-primary transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              善用 AI 整理脈絡，同時保留自己下結論的空間，學習成效最穩定。
            </p>

            <footer className="flex items-center justify-end pt-1 border-t border-light-outline-variant/40">
              <button
                type="button"
                onClick={() => onNavigate('growth')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-lavender-soft text-light-primary border border-light-outline-variant font-label hover:bg-lavender-tint transition-colors duration-state-change cursor-pointer"
              >
                <Icon name="edit_note" className="text-title-md" />
                <span className="font-label text-label-md">記錄今日使用</span>
              </button>
            </footer>
          </article>

          {/* Daily Thinking Tip Card */}
          <button
            type="button"
            onClick={() => onNavigate('guidelines')}
            className="w-full text-left bg-light-surface-container-low border border-light-outline-variant/50 rounded-md p-4 flex items-center justify-between gap-3 hover:bg-lavender-tint/50 transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-sm bg-light-surface-container-lowest text-light-primary flex items-center justify-center border border-light-outline-variant/40 shrink-0">
                <Icon name="lightbulb" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label text-label-md text-light-primary">今日思考小提醒</span>
                <p className="font-body text-body-sm text-light-on-surface text-balance">
                  先手寫 3 個問題，再請 AI 檢視你的論點盲點
                </p>
              </div>
            </div>
            <Icon name="arrow_forward" className="text-title-lg text-light-primary shrink-0" />
          </button>
        </section>

        {/* Section 2: Featured Learning Units */}
        <section aria-labelledby="learning-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="learning-heading" className="font-headline text-title-lg text-light-on-surface">
              精選學習單元
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              查看全部 ({totalCount})
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {/* Featured Unit Card */}
            <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm">
              <header className="flex flex-col gap-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    role="status"
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full ${
                      featuredUnit.status === 'completed'
                        ? 'bg-light-surface-container-low text-success border border-success/20'
                        : 'bg-lavender-soft text-light-primary'
                    }`}
                  >
                    <span className="font-label text-label-md tabular-nums">
                      {featuredUnit.status === 'completed'
                        ? '已完成 · 5/5 小節'
                        : `進行中 · ${featuredUnit.currentStep || 3}/${featuredUnit.totalSteps || 5} 小節`}
                    </span>
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    單元 {featuredUnit.id} · 約 {featuredUnit.duration}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-on-surface text-balance mt-1">
                  {featuredUnit.title}
                </h3>
              </header>

              <div className="flex flex-col gap-2.5">
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {featuredUnit.description}
                </p>
                <div className="bg-light-surface-container-low rounded-sm p-3 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-primary">本單元學習重點</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    1. 哪些段落可請 AI 潤飾　2. 如何附上透明使用聲明
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('unit-detail', featuredUnit.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary active:scale-95 transition-colors duration-state-change cursor-pointer"
                >
                  <Icon name="play_arrow" className="text-title-md" />
                  <span className="font-label text-label-lg">繼續單元</span>
                </button>
              </footer>
            </article>

            {/* Show 4 secondary units neatly like curated preview, expandable or link to full courses */}
            {secondaryUnits.slice(0, 5).map((unit) => (
              <button
                key={unit.id}
                type="button"
                onClick={() => onNavigate('unit-detail', unit.id)}
                className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-center justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface truncate">{unit.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    單元 {unit.id} · {unit.duration} · {unit.subtitle}
                  </p>
                </div>
                <Icon
                  name={unit.status === 'completed' ? 'check_circle' : 'arrow_forward'}
                  className={`text-title-lg shrink-0 ${
                    unit.status === 'completed' ? 'text-success' : 'text-light-primary'
                  }`}
                />
              </button>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-lavender-soft text-light-primary border border-light-outline-variant font-label hover:bg-lavender-tint transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">查看全部精選課程</span>
              <Icon name="arrow_forward" className="text-title-md" />
            </button>
          </div>
        </section>

        {/* Section 3: Five Core Features Hub */}
        <section aria-labelledby="features-heading" className="flex flex-col gap-3">
          <h2 id="features-heading" className="font-headline text-title-lg text-light-on-surface">
            探索五大指南功能
          </h2>

          <div className="grid grid-cols-2 gap-3 items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('guidelines')}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                <Icon name="menu_book" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">AI 使用指引</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">合理範圍與倫理規範</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenNotifications();
              }}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                  <Icon name="forum" className="text-title-lg" />
                </div>
                {unreadRepliesCount > 0 && (
                  <span
                    role="status"
                    aria-label={`${unreadRepliesCount} 則教師新回覆`}
                    className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary tabular-nums font-label text-label-sm"
                  >
                    {unreadRepliesCount}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">師生對話平台</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">匿名提問與經驗交流</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                <Icon name="auto_stories" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">課程與測驗專區</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">學習單元與隨堂測驗</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('growth')}
              className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex flex-col justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
            >
              <div className="w-9 h-9 rounded-sm bg-lavender-soft text-light-primary flex items-center justify-center">
                <Icon name="insights" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-light-on-surface">個人成長紀錄</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">習慣檢視與學習心得</p>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="w-full text-left bg-light-surface-container-low border border-light-outline-variant/50 rounded-md p-4 flex items-center justify-between gap-3 hover:bg-lavender-tint/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-sm bg-light-surface-container-lowest text-light-primary flex items-center justify-center border border-light-outline-variant/40 shrink-0">
                <Icon name="event" className="text-title-lg" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface">校園活動專區</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums truncate">
                  12/08 數位素養與 AI 協作講座 · 開放報名
                </p>
              </div>
            </div>
            <Icon name="arrow_forward" className="text-title-lg text-light-primary shrink-0" />
          </button>
        </section>

        {/* Section 4: Pending Assignment & Common Myths */}
        <section aria-labelledby="todo-myths-heading" className="flex flex-col gap-3">
          <h2 id="todo-myths-heading" className="font-headline text-title-lg text-light-on-surface">
            本週待辦與迷思澄清
          </h2>

          <button
            type="button"
            onClick={() => onNavigate('assignment-submit')}
            className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-center justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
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

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-center justify-between gap-3 hover:border-light-primary/50 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-lavender-soft text-light-primary">
                  <span className="font-label text-label-sm whitespace-nowrap">隨堂測驗</span>
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  3 題情境挑戰 · 約 3 分鐘
                </span>
              </div>
              <h3 className="font-title text-title-md text-light-on-surface">資料查證與倫理邊界測驗</h3>
            </div>
            <Icon name="quiz" className="text-title-lg text-light-primary shrink-0" />
          </button>

          <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm">
            <header className="flex items-center justify-between gap-2">
              <h3 className="font-title text-title-md text-light-on-surface">常見 AI 學習迷思</h3>
              <button
                type="button"
                onClick={() => onNavigate('guidelines')}
                className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
              >
                查看完整指引
              </button>
            </header>

            <div className="flex flex-col gap-3">
              {MYTH_BUSTING_ITEMS.map((item) => (
                <div key={item.myth} className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">{item.myth}</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">{item.fact}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </>
  );
}
