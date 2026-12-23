import { useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { QUIZ_QUESTIONS } from '../data/seedData';
import { QuizAttempt, RouteId } from '../types';

interface QuizPlayPageProps {
  onBack: () => void;
  onComplete: (attempt: QuizAttempt) => void;
  onNavigate: (route: RouteId) => void;
}

export function QuizPlayPage({ onBack, onComplete }: QuizPlayPageProps) {
  const [selected, setSelected] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(selected).length;
  const totalCount = QUIZ_QUESTIONS.length;
  const pct = Math.round((answeredCount / totalCount) * 100);

  const handleSelect = (qId: string, optionId: string) => {
    setSelected((prev) => ({ ...prev, [qId]: optionId }));
  };

  const handleFinish = () => {
    let correct = 0;
    for (const q of QUIZ_QUESTIONS) {
      const picked = q.options.find((o) => o.id === selected[q.id]);
      if (picked?.isCorrect) correct += 1;
    }
    const score = Math.round((correct / totalCount) * 100);
    onComplete({
      answers: selected,
      score,
      correctCount: correct,
      totalCount,
      completedAt: '剛剛',
    });
  };

  return (
    <>
      <SubHeader
        title="隨堂測驗挑戰"
        subtitle="透過情境判斷檢驗 AI 素養"
        onBack={onBack}
        backLabel="返回首頁"
        rightSlot={
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-lavender-soft text-light-primary font-label text-label-md tabular-nums whitespace-nowrap">
            已答 {answeredCount} / {totalCount}
          </span>
        }
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        <section aria-labelledby="quiz-progress-heading">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
            <header className="flex items-center justify-between gap-2">
              <h2 id="quiz-progress-heading" className="font-title text-title-md text-light-on-surface">
                資料查證與倫理邊界測驗
              </h2>
              <span className="font-display text-title-lg text-light-primary tabular-nums">{pct}%</span>
            </header>
            <div className="w-full h-2 rounded-full bg-lavender-soft overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              完成以下 {totalCount} 題互動情境題後，即可查看詳細解析與個人學習建議。
            </p>
          </article>
        </section>

        <section aria-labelledby="quiz-questions-heading" className="flex flex-col gap-3.5">
          <h2 id="quiz-questions-heading" className="font-headline text-title-lg text-light-on-surface">
            測驗題目列表
          </h2>

          {QUIZ_QUESTIONS.map((q) => {
            const pickedId = selected[q.id];
            const pickedOption = q.options.find((o) => o.id === pickedId);

            return (
              <article
                key={q.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3.5 shadow-sm"
              >
                <header className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                    {q.typeLabel}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">{q.topic}</span>
                </header>

                <h3 className="font-title text-title-md text-light-on-surface text-balance">{q.question}</h3>

                <div className="flex flex-col gap-2.5">
                  {q.options.map((opt) => {
                    const isActive = pickedId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelect(q.id, opt.id)}
                        className={`w-full text-left rounded-sm border px-4 py-3 font-body text-body-md transition-colors duration-state-change cursor-pointer ${
                          isActive
                            ? 'border-light-primary bg-lavender-soft text-light-on-surface font-medium'
                            : 'border-light-outline-variant/70 bg-light-surface-container-low text-light-on-surface hover:border-light-primary/50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {pickedOption && (
                  <p
                    className={`font-body text-body-sm rounded-sm p-3 ${
                      pickedOption.isCorrect
                        ? 'bg-light-surface-container-low text-success border border-success/20'
                        : 'bg-light-surface-container-low text-warning border border-warning/20'
                    }`}
                  >
                    {pickedOption.explain}
                  </p>
                )}
              </article>
            );
          })}

          <button
            type="button"
            onClick={handleFinish}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <Icon name="fact_check" className="text-title-md" />
            <span>完成測驗並查看結算</span>
          </button>
        </section>
      </main>
    </>
  );
}
