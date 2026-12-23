import { useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { GUIDELINE_ALLOWED, GUIDELINE_AVOID, GUIDELINE_TEMPLATES } from '../data/seedData';

interface GuidelinesPageProps {
  onBack: () => void;
  onToast: (msg: string) => void;
}

export function GuidelinesPage({ onBack, onToast }: GuidelinesPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback gracefully inside restricted iframe
    }
    setCopiedId(id);
    onToast('已複製聲明範本');
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  return (
    <>
      <SubHeader
        title="AI 使用指引"
        subtitle="合理邊界與學術倫理速查"
        onBack={onBack}
        backLabel="返回上一頁"
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-6">
        {/* Core Principle Card */}
        <article className="bg-lavender-soft border border-light-outline-variant/60 rounded-md p-5 flex items-start gap-3.5 shadow-sm">
          <div className="w-10 h-10 rounded-sm bg-light-surface-container-lowest text-light-primary flex items-center justify-center border border-light-outline-variant/40 shrink-0">
            <Icon name="menu_book" className="text-title-lg" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="font-title text-title-md text-light-on-surface">核心原則：輔助思考，而非取代</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              學校鼓勵你善用 AI 提升整理與檢視效率，只要保持透明標示並親自查證，就能安心使用。
            </p>
          </div>
        </article>

        {/* Allowed Scope */}
        <section aria-labelledby="allowed-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="allowed-heading" className="font-headline text-title-lg text-light-on-surface">
              合理使用範圍
            </h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-success border border-success/20 font-label text-label-md tabular-nums">
              {GUIDELINE_ALLOWED.length} 項
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {GUIDELINE_ALLOWED.map((item) => (
              <article
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-start gap-3 shadow-sm"
              >
                <Icon name="check_circle" className="text-title-lg text-success shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Avoid Behaviors */}
        <section aria-labelledby="avoid-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="avoid-heading" className="font-headline text-title-lg text-light-on-surface">
              應避免行為
            </h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-warning border border-warning/20 font-label text-label-md tabular-nums">
              {GUIDELINE_AVOID.length} 項
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {GUIDELINE_AVOID.map((item) => (
              <article
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-4 flex items-start gap-3 shadow-sm"
              >
                <Icon name="warning" className="text-title-lg text-warning shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Citation Templates */}
        <section aria-labelledby="templates-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 id="templates-heading" className="font-headline text-title-lg text-light-on-surface">
              AI 使用聲明引用範例
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {GUIDELINE_TEMPLATES.length} 則範本
            </span>
          </div>

          {GUIDELINE_TEMPLATES.map((tpl) => {
            const isCopied = copiedId === tpl.id;
            return (
              <article
                key={tpl.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface">{tpl.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{tpl.subtitle}</p>
                </div>
                <blockquote className="bg-light-surface-container-low rounded-sm p-3.5 font-body text-body-sm text-light-on-surface leading-relaxed">
                  {tpl.text}
                </blockquote>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopy(tpl.id, tpl.text)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                      isCopied
                        ? 'bg-light-surface-container-low text-success border border-success/30'
                        : 'bg-lavender-soft text-light-primary border border-light-outline-variant hover:bg-lavender-tint'
                    }`}
                  >
                    <Icon name={isCopied ? 'check' : 'content_copy'} className="text-title-md" />
                    <span>{isCopied ? '已複製' : tpl.buttonLabel}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      </main>
    </>
  );
}
