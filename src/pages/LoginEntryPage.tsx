import { Icon } from '../components/Icon';
import { Role } from '../types';

interface LoginEntryPageProps {
  onSelectRole: (role: Role) => void;
}

export function LoginEntryPage({ onSelectRole }: LoginEntryPageProps) {
  return (
    <div className="min-h-screen w-full bg-[#EFEAF7]">
      <div className="min-h-screen max-w-md mx-auto bg-light-surface px-page-margin py-10 flex flex-col justify-between gap-8 sm:shadow-[0_0_0_1px_rgba(201,196,216,0.45),0_12px_36px_rgba(28,26,36,0.06)]">
        {/* Brand Hero */}
        <header className="flex flex-col items-center text-center gap-3 pt-4">
          <div className="w-16 h-16 rounded-xl bg-lavender-soft border border-light-outline-variant/50 flex items-center justify-center text-light-primary shadow-sm">
            <Icon name="psychology" className="text-[32px]" />
          </div>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-lg text-light-on-surface">AI學習指南</h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              讓 AI 成為輔助思考的夥伴，而不是取代獨立思考的捷徑
            </p>
          </div>
        </header>

        {/* Role Selection Entry Cards */}
        <main className="flex-1 flex flex-col justify-center gap-4">
          <h2 className="font-title text-title-md text-light-on-surface text-center">請選擇您的登入身分</h2>

          <button
            type="button"
            onClick={() => onSelectRole('student')}
            className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex items-center justify-between gap-4 shadow-sm hover:border-light-primary/60 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-md bg-lavender-soft text-light-primary flex items-center justify-center shrink-0">
                <Icon name="person" className="text-headline-md" />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface">我是學生</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                  進入課程單元、使用指引、匿名提問與個人成長紀錄
                </p>
              </div>
            </div>
            <Icon name="arrow_forward" className="text-title-lg text-light-primary shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onSelectRole('teacher')}
            className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex items-center justify-between gap-4 shadow-sm hover:border-light-primary/60 hover:bg-lavender-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-md bg-lavender-soft text-light-primary flex items-center justify-center shrink-0">
                <Icon name="school" className="text-headline-md" />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface">我是教師</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                  檢視班級 AI 素養統計、作業區評分、回覆匿名提問與管理活動
                </p>
              </div>
            </div>
            <Icon name="arrow_forward" className="text-title-lg text-light-primary shrink-0" />
          </button>
        </main>

        {/* Footer Note */}
        <footer className="text-center pb-2">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            保護個人隱私 · 師生匿名對話全程加密
          </p>
        </footer>
      </div>
    </div>
  );
}
