import { ReactNode } from 'react';
import { RouteId } from '../types';
import { Icon } from './Icon';

interface AppShellProps {
  children: ReactNode;
  bottomNav?: 'student' | 'teacher' | 'none';
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  noPaddingBottom?: boolean;
}

const STUDENT_TABS: { route: RouteId; icon: string; label: string; match: RouteId[] }[] = [
  { route: 'student-home', icon: 'home', label: '首頁', match: ['student-home'] },
  {
    route: 'courses',
    icon: 'school',
    label: '課程單元',
    match: ['courses', 'unit-detail', 'quiz', 'quiz-result', 'assignment-submit', 'guidelines'],
  },
  { route: 'dialogue', icon: 'forum', label: '師生對話', match: ['dialogue'] },
  { route: 'growth', icon: 'insights', label: '成長紀錄', match: ['growth', 'events'] },
];

const TEACHER_TABS: { route: RouteId; icon: string; label: string; match: RouteId[] }[] = [
  { route: 'teacher-dashboard', icon: 'dashboard', label: '總覽', match: ['teacher-dashboard'] },
  { route: 'teacher-grading', icon: 'rate_review', label: '作業評分', match: ['teacher-grading'] },
  { route: 'teacher-dialogue', icon: 'forum', label: '師生對話', match: ['teacher-dialogue'] },
  {
    route: 'teacher-events',
    icon: 'event',
    label: '活動管理',
    match: ['teacher-events', 'teacher-event-create'],
  },
];

export function AppShell({
  children,
  bottomNav = 'none',
  activeRoute,
  onNavigate,
  noPaddingBottom = false,
}: AppShellProps) {
  const tabs = bottomNav === 'student' ? STUDENT_TABS : bottomNav === 'teacher' ? TEACHER_TABS : [];

  return (
    <div className="min-h-screen w-full bg-[#EFEAF7]">
      <div
        className={`relative min-h-screen max-w-md mx-auto bg-light-surface flex flex-col sm:shadow-[0_0_0_1px_rgba(201,196,216,0.45),0_12px_36px_rgba(28,26,36,0.06)] ${
          bottomNav !== 'none' && !noPaddingBottom ? 'pb-24' : ''
        }`}
      >
        {children}

        {bottomNav !== 'none' && (
          <nav
            aria-label={bottomNav === 'teacher' ? '教師端導覽' : '主要導覽'}
            className="fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant/40 px-4 py-2"
          >
            <ul className="grid grid-cols-4 gap-1">
              {tabs.map((tab) => {
                const isActive = tab.match.includes(activeRoute);
                return (
                  <li key={tab.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(tab.route)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex flex-col items-center justify-center gap-1 py-1.5 rounded-sm transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        isActive
                          ? 'text-light-primary'
                          : 'text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      <Icon name={tab.icon} className="text-title-lg" filled={isActive} />
                      <span className="font-label text-label-sm whitespace-nowrap">{tab.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}

interface SubHeaderProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
  backLabel?: string;
  rightSlot?: ReactNode;
}

export function SubHeader({ title, subtitle, onBack, backLabel = '返回', rightSlot }: SubHeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/30 px-page-margin py-3.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change shrink-0 cursor-pointer"
        >
          <Icon name="arrow_back" className="text-title-lg" />
        </button>
        <div className="flex flex-col min-w-0">
          <h1 className="font-headline text-title-lg text-light-on-surface leading-tight truncate">{title}</h1>
          {subtitle && (
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">{subtitle}</p>
          )}
        </div>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </header>
  );
}
