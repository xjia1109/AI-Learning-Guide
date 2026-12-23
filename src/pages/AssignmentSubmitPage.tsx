import { FormEvent, useRef, useState } from 'react';
import { SubHeader } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { RouteId, StudentSubmissionRecord } from '../types';

interface AssignmentSubmitPageProps {
  submission: StudentSubmissionRecord;
  onBack: () => void;
  onSubmit: (record: Omit<StudentSubmissionRecord, 'submitted' | 'submittedAt'>) => void;
  onNavigate: (route: RouteId) => void;
  onToast: (msg: string) => void;
}

const AI_SCOPES = [
  '完全獨立完成（未使用任何 AI 工具）',
  '文獻閱讀與架構大綱發想',
  '外文期刊段落翻譯輔助',
  '個人撰寫後之文法與詞彙潤飾',
];

export function AssignmentSubmitPage({
  submission,
  onBack,
  onSubmit,
  onNavigate,
  onToast,
}: AssignmentSubmitPageProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [topic, setTopic] = useState(submission.topic || '');
  const [fileName, setFileName] = useState(submission.fileName || '');
  const [scopes, setScopes] = useState<string[]>(
    submission.scopes.length ? submission.scopes : ['文獻閱讀與架構大綱發想']
  );
  const [verificationNote, setVerificationNote] = useState(submission.verificationNote || '');
  const [confirmed, setConfirmed] = useState(submission.confirmed);
  const [showSuccess, setShowSuccess] = useState(submission.submitted);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleScope = (scope: string) => {
    setScopes((prev) => {
      if (scope === AI_SCOPES[0]) {
        return prev.includes(scope) ? [] : [scope];
      }
      const withoutNone = prev.filter((s) => s !== AI_SCOPES[0]);
      return withoutNone.includes(scope)
        ? withoutNone.filter((s) => s !== scope)
        : [...withoutNone, scope];
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setErrorMsg('請填寫報告主題名稱。');
      return;
    }
    if (!scopes.length) {
      setErrorMsg('請至少勾選一項 AI 輔助使用範圍。');
      return;
    }
    if (!confirmed) {
      setErrorMsg('請勾選誠實申報確認。');
      return;
    }
    setErrorMsg('');
    onSubmit({
      topic: topic.trim(),
      fileName: fileName || '期末報告初稿.pdf',
      scopes,
      verificationNote: verificationNote.trim(),
      confirmed: true,
    });
    setShowSuccess(true);
    onToast('作業與 AI 聲明已送出並同步至教師端');
  };

  return (
    <>
      <SubHeader
        title="作業繳交與 AI 聲明"
        subtitle="期末報告初稿 · 截止 12/18 23:59"
        onBack={onBack}
        backLabel="返回上一頁"
      />

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {/* Task Header Card */}
        <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-title-md text-light-on-surface">期末報告初稿</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">陳教授 · 建議字數 2,000 字以上</p>
            </div>
            <span
              className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-md ${
                showSuccess
                  ? 'bg-light-surface-container-low text-success border border-success/20'
                  : 'bg-lavender-soft text-light-primary'
              }`}
            >
              {showSuccess ? '已繳交' : '尚未繳交'}
            </span>
          </header>
          <div className="bg-light-surface-container-low rounded-sm p-3.5 flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-primary">本作業 AI 使用規範</span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              允許使用 AI 進行大綱發想、外文翻譯與文法潤飾，請於下方誠實勾選使用範圍並附上查證說明。
            </p>
          </div>
        </article>

        {showSuccess ? (
          <article className="bg-light-surface-container-lowest border border-success/25 rounded-md p-6 flex flex-col items-center text-center gap-4 shadow-sm">
            <div className="w-14 h-14 rounded-full bg-light-surface-container-low text-success flex items-center justify-center">
              <Icon name="check_circle" className="text-[32px]" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">作業與 AI 聲明已送出</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                待教師批閱 · {submission.submittedAt || '剛剛'}
              </p>
            </div>

            <div className="w-full text-left bg-light-surface-container-low rounded-sm p-4 flex flex-col gap-2">
              <span className="font-label text-label-md text-light-primary">你的聲明摘要</span>
              <p className="font-body text-body-sm text-light-on-surface">
                <strong>主題：</strong>
                {submission.topic || topic}
              </p>
              <p className="font-body text-body-sm text-light-on-surface">
                <strong>檔案：</strong>
                {submission.fileName || fileName || '期末報告初稿.pdf'}
              </p>
              <p className="font-body text-body-sm text-light-on-surface">
                <strong>AI 範圍：</strong>
                {(submission.scopes.length ? submission.scopes : scopes).join('、')}
              </p>
              {(submission.verificationNote || verificationNote) && (
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {submission.verificationNote || verificationNote}
                </p>
              )}
            </div>

            <div className="w-full flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="w-full px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                返回課程單元
              </button>
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                className="w-full px-5 py-2.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md hover:bg-lavender-tint transition-colors cursor-pointer"
              >
                重新編輯與補交
              </button>
            </div>
          </article>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-4 shadow-sm"
          >
            <h2 className="font-title text-title-md text-light-on-surface">填寫繳交內容</h2>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="assign-topic" className="font-label text-label-md text-light-on-surface">
                報告主題名稱
              </label>
              <input
                id="assign-topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例如：生成式 AI 對大學生資料查證習慣之影響"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/25"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">上傳報告檔案（PDF / DOCX）</span>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setFileName(f.name);
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full flex items-center justify-between gap-3 rounded-sm border border-dashed border-light-outline-variant bg-light-surface-container-low px-4 py-3 hover:border-light-primary hover:bg-lavender-soft/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon name="upload_file" className="text-title-lg text-light-primary shrink-0" />
                  <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {fileName || '點擊選擇報告檔案'}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-lavender-soft text-light-primary font-label text-label-sm shrink-0">
                  瀏覽
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface">AI 輔助使用範圍（可複選）</span>
              {AI_SCOPES.map((scope) => {
                const checked = scopes.includes(scope);
                return (
                  <label
                    key={scope}
                    className={`flex items-center gap-3 p-3 rounded-sm border cursor-pointer transition-colors ${
                      checked
                        ? 'border-light-primary bg-lavender-soft/60'
                        : 'border-light-outline-variant/60 bg-light-surface-container-low'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleScope(scope)}
                      className="w-4 h-4 accent-[#5B3CDD]"
                    />
                    <span className="font-body text-body-sm text-light-on-surface">{scope}</span>
                  </label>
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="assign-note" className="font-label text-label-md text-light-on-surface">
                具體使用段落與查證說明
              </label>
              <textarea
                id="assign-note"
                rows={3}
                value={verificationNote}
                onChange={(e) => setVerificationNote(e.target.value)}
                placeholder="例如：僅使用 AI 翻譯第 2 節英文文獻摘要，並已回到 Google Scholar 核對 6 篇期刊 DOI 與數據。"
                className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/25"
              />
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-sm bg-light-surface-container-low cursor-pointer">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#5B3CDD]"
              />
              <span className="font-body text-body-sm text-light-on-surface">
                我確認本報告核心論點為本人獨立思考撰寫，且已如實申報 AI 輔助範圍與文獻出處。
              </span>
            </label>

            {errorMsg && (
              <p className="font-body text-body-sm text-light-error bg-light-error-container/40 rounded-sm px-3 py-2">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <Icon name="send" className="text-title-md" />
              <span>送出作業與 AI 聲明</span>
            </button>
          </form>
        )}
      </main>
    </>
  );
}
