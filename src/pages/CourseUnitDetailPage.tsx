import { useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { UNIT_2_SECTIONS } from '../data/seedData';
import { CourseUnit, RouteId } from '../types';

interface CourseUnitDetailPageProps {
  unit: CourseUnit;
  onBack: () => void;
  onNavigate: (route: RouteId) => void;
  onUpdateProgress: (unitId: number, step: number, totalSteps: number) => void;
}

export function CourseUnitDetailPage({
  unit,
  onBack,
  onNavigate,
  onUpdateProgress,
}: CourseUnitDetailPageProps) {
  const sections = unit.sections?.length
    ? unit.sections
    : UNIT_2_SECTIONS.map((s) =>
        s.step === 3
          ? {
              ...s,
              heading: unit.title,
              body: unit.description,
            }
          : s
      );

  const initialIdx = Math.min(Math.max((unit.currentStep || 3) - 1, 0), sections.length - 1);
  const [currentIndex, setCurrentIndex] = useState(unit.id === 2 ? initialIdx : 0);
  const [checks, setChecks] = useState<boolean[]>([false, false]);

  const current = sections[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === sections.length - 1;
  const checkedCount = checks.filter(Boolean).length;

  const handleGo = (nextIdx: number) => {
    setCurrentIndex(nextIdx);
    onUpdateProgress(unit.id, sections[nextIdx].step, sections.length);
  };

  return (
    <>
      <SubHeader
        title={unit.title}
        subtitle={`單元 ${unit.id} · 第 ${current.step} / ${sections.length} 節 · ${current.percent}%`}
        onBack={onBack}
        backLabel="返回課程單元"
      />

      <div className="w-full h-1.5 bg-lavender-soft">
        <div
          className="h-full bg-light-primary transition-all duration-300"
          role="progressbar"
          aria-valuenow={current.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`閱讀進度 ${current.percent}%`}
          style={{ width: `${current.percent}%` }}
        />
      </div>

      <main className="flex-1 px-page-margin pt-5 pb-28 flex flex-col gap-5">
        {/* Reading Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
              {current.tag}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              第 {current.step} 節
            </span>
          </div>

          <h2 className="font-headline text-headline-md text-light-on-surface text-balance">{current.heading}</h2>

          <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">{current.body}</p>

          {/* Contrast Scenarios */}
          <div className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant/40">
            <h3 className="font-title text-title-md text-light-on-surface">情境對照判斷</h3>

            <div className="bg-light-surface-container-low border border-success/20 rounded-sm p-3.5 flex items-start gap-2.5">
              <Icon name="check_circle" className="text-title-lg text-success shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-success">合理輔助</span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {current.goodExample || '請 AI 幫忙列出討論面向，再自行查詢論文撰寫內容。'}
                </p>
              </div>
            </div>

            <div className="bg-light-error-container/35 border border-light-error/20 rounded-sm p-3.5 flex items-start gap-2.5">
              <Icon name="cancel" className="text-title-lg text-light-error shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-light-error">不當代寫</span>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {current.badExample || '直接要求 AI 生成完整報告並複製貼上，未經改寫與查證就繳交。'}
                </p>
              </div>
            </div>
          </div>

          {/* Key Takeaway */}
          <div className="bg-lavender-soft/70 border border-light-outline-variant/50 rounded-sm p-3.5 flex items-start gap-2.5">
            <Icon name="lightbulb" className="text-title-lg text-light-primary shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-md text-light-primary">本節重點提示</span>
              <p className="font-body text-body-sm text-light-on-surface">{current.takeaway}</p>
            </div>
          </div>
        </article>

        {/* Self-Check Checklist */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
          <header className="flex items-center justify-between gap-2">
            <h3 className="font-title text-title-md text-light-on-surface">讀完後自我檢核</h3>
            <span className="font-label text-label-md text-light-primary tabular-nums">{checkedCount} / 2 完成</span>
          </header>

          <label className="flex items-start gap-3 p-3 rounded-sm bg-light-surface-container-low cursor-pointer">
            <input
              type="checkbox"
              checked={checks[0]}
              onChange={(e) => setChecks([e.target.checked, checks[1]])}
              className="mt-0.5 w-4 h-4 rounded border-light-outline-variant text-light-primary focus:ring-light-primary accent-[#5B3CDD]"
            />
            <span className="font-body text-body-sm text-light-on-surface">
              我能區分「協助發想大綱」與「整段複製代寫」的界線。
            </span>
          </label>

          <label className="flex items-start gap-3 p-3 rounded-sm bg-light-surface-container-low cursor-pointer">
            <input
              type="checkbox"
              checked={checks[1]}
              onChange={(e) => setChecks([checks[0], e.target.checked])}
              className="mt-0.5 w-4 h-4 rounded border-light-outline-variant text-light-primary focus:ring-light-primary accent-[#5B3CDD]"
            />
            <span className="font-body text-body-sm text-light-on-surface">
              我知道在作業末段需附上 AI 輔助方式與查證說明。
            </span>
          </label>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('guidelines')}
              className="px-3 py-2.5 rounded-full bg-lavender-soft text-light-primary border border-light-outline-variant font-label text-label-md hover:bg-lavender-tint transition-colors cursor-pointer"
            >
              查看 AI 使用指引
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="px-3 py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-lavender-soft transition-colors cursor-pointer"
            >
              前往隨堂測驗
            </button>
          </div>
        </article>
      </main>

      {/* Fixed Bottom Stepper Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant/40 px-page-margin py-3 flex items-center justify-between gap-3">
        {isFirst ? (
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md hover:bg-lavender-tint transition-colors cursor-pointer whitespace-nowrap"
          >
            返回列表
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleGo(currentIndex - 1)}
            className="px-4 py-2.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md hover:bg-lavender-tint transition-colors cursor-pointer whitespace-nowrap"
          >
            上一節
          </button>
        )}

        {isLast ? (
          <button
            type="button"
            onClick={() => {
              onUpdateProgress(unit.id, sections.length, sections.length);
              onNavigate('courses');
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span>完成閱讀，返回單元列表</span>
            <Icon name="check_circle" className="text-title-md" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleGo(currentIndex + 1)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span className="truncate">下一節：{sections[currentIndex + 1].tag}</span>
            <Icon name="arrow_forward" className="text-title-md shrink-0" />
          </button>
        )}
      </footer>
    </>
  );
}
