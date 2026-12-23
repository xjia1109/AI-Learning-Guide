import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { QUIZ_QUESTIONS } from '../data/seedData';
import { QuizAttempt, RouteId } from '../types';

interface QuizResultPageProps {
  attempt: QuizAttempt | null;
  onNavigate: (route: RouteId) => void;
}

export function QuizResultPage({ attempt, onNavigate }: QuizResultPageProps) {
  const score = attempt?.score ?? 80;
  const correctCount = attempt?.correctCount ?? 4;
  const totalCount = attempt?.totalCount ?? 5;
  const passed = score >= 60;

  return (
    <>
      <SubHeader
        title="隨堂測驗結算"
        subtitle="報告撰寫的學術倫理邊界"
        onBack={() => onNavigate('courses')}
        backLabel="返回課程與測驗"
      />

      <main className="flex-1 px-page-margin pt-5 pb-28 flex flex-col gap-5">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-6 flex flex-col items-center text-center gap-3.5 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-lavender-soft text-light-primary flex items-center justify-center">
            <Icon name="workspace_premium" className="text-[34px]" />
          </div>

          <span
            role="status"
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border font-label text-label-md ${
              passed
                ? 'bg-light-surface-container-low text-success border-success/20'
                : 'bg-light-surface-container-low text-warning border-warning/20'
            }`}
          >
            <Icon name={passed ? 'check_circle' : 'info'} className="text-title-md" />
            <span>{passed ? '通過單元測驗' : '建議再複習一次'}</span>
          </span>

          <div className="flex flex-col gap-1">
            <span className="font-display text-display-lg text-light-primary tabular-nums">{score} 分</span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              答對 {correctCount} / {totalCount} 題 · 獲得自主學習里程碑進度
            </span>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-balance">
            {passed
              ? '你已經清楚掌握報告撰寫時與 AI 協作的安全界線，能更安心地完成課業！'
              : '不用氣餒！看看下方的重點解析，再挑戰一次就能更熟悉 AI 倫理界線。'}
          </p>
        </article>

        <section aria-labelledby="review-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 id="review-heading" className="font-headline text-title-lg text-light-on-surface">
              錯題與重點複習
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              重新挑戰
            </button>
          </div>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
            <header className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                第 2 題解析
              </span>
              <span className="font-label text-label-sm text-warning">需再留意</span>
            </header>
            <h3 className="font-title text-title-md text-light-on-surface">
              AI 提供的期刊文獻標題可以直接放進報告的參考文獻嗎？
            </h3>
            <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary">正確做法</span>
              <p className="font-body text-body-sm text-light-on-surface-variant">{QUIZ_QUESTIONS[1].reviewTip}</p>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
            <header className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                第 3 題重點
              </span>
              <span className="font-label text-label-sm text-success">已掌握</span>
            </header>
            <h3 className="font-title text-title-md text-light-on-surface">
              先手寫自己的摘要與疑問，再請 AI 檢查盲點
            </h3>
            <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary">延伸應用</span>
              <p className="font-body text-body-sm text-light-on-surface-variant">{QUIZ_QUESTIONS[2].reviewTip}</p>
            </div>
          </article>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant/40 px-page-margin py-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('courses')}
          className="px-4 py-2.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md hover:bg-lavender-tint transition-colors cursor-pointer whitespace-nowrap"
        >
          返回課程列表
        </button>
        <button
          type="button"
          onClick={() => onNavigate('growth')}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          <span>查看個人成長紀錄</span>
          <Icon name="arrow_forward" className="text-title-md" />
        </button>
      </footer>
    </>
  );
}
