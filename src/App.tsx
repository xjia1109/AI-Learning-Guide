import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { Toast } from './components/Toast';
import { AssignmentSubmitPage } from './pages/AssignmentSubmitPage';
import { CampusEventsPage } from './pages/CampusEventsPage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseUnitDetailPage } from './pages/CourseUnitDetailPage';
import { DialoguePage } from './pages/DialoguePage';
import { GrowthLogPage } from './pages/GrowthLogPage';
import { GuidelinesPage } from './pages/GuidelinesPage';
import { LoginEntryPage } from './pages/LoginEntryPage';
import { QuizPlayPage } from './pages/QuizPlayPage';
import { QuizResultPage } from './pages/QuizResultPage';
import { StudentHomePage } from './pages/StudentHomePage';
import { TeacherCreateEventPage } from './pages/TeacherCreateEventPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';
import { TeacherDialoguePage } from './pages/TeacherDialoguePage';
import { TeacherEventsPage } from './pages/TeacherEventsPage';
import { TeacherGradingPage } from './pages/TeacherGradingPage';
import { useAppStore } from './store/useAppStore';
import { QuizAttempt, Role, RouteId } from './types';

export default function App() {
  const {
    state,
    setRole,
    markRepliesRead,
    updateUnitProgress,
    recordQuizAttempt,
    submitStudentAssignment,
    addDialoguePost,
    toggleHelpfulPost,
    replyToDialoguePost,
    addGrowthLog,
    updateGrowthLog,
    toggleEventRegistration,
    updateTeacherEvent,
    createTeacherEvent,
    gradeTeacherAssignment,
  } = useAppStore();

  const [history, setHistory] = useState<RouteId[]>(['login']);
  const [selectedUnitId, setSelectedUnitId] = useState<number>(2);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeRoute = history[history.length - 1] || 'login';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeRoute]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  const navigate = useCallback((route: RouteId, unitId?: number) => {
    if (typeof unitId === 'number') {
      setSelectedUnitId(unitId);
    }
    setHistory((prev) => {
      if (prev[prev.length - 1] === route) return prev;
      return [...prev, route];
    });
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length <= 1) {
        return [state.activeRole === 'teacher' ? 'teacher-dashboard' : 'student-home'];
      }
      return prev.slice(0, -1);
    });
  }, [state.activeRole]);

  const handleSelectRole = useCallback(
    (role: Role) => {
      setRole(role);
      setHistory([role === 'teacher' ? 'teacher-dashboard' : 'student-home']);
    },
    [setRole]
  );

  const handleLogout = useCallback(() => {
    setRole(null);
    setHistory(['login']);
  }, [setRole]);

  const handleOpenNotifications = useCallback(() => {
    markRepliesRead();
    navigate('dialogue');
  }, [markRepliesRead, navigate]);

  const handleQuizComplete = useCallback(
    (attempt: QuizAttempt) => {
      recordQuizAttempt(attempt);
      navigate('quiz-result');
    },
    [recordQuizAttempt, navigate]
  );

  const activeUnit = state.units.find((u) => u.id === selectedUnitId) || state.units[1] || state.units[0];

  if (activeRoute === 'login') {
    return (
      <>
        <LoginEntryPage onSelectRole={handleSelectRole} />
        <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
      </>
    );
  }

  const isTeacherRoute =
    activeRoute === 'teacher-dashboard' ||
    activeRoute === 'teacher-grading' ||
    activeRoute === 'teacher-dialogue' ||
    activeRoute === 'teacher-events' ||
    activeRoute === 'teacher-event-create';

  const hideBottomNav = activeRoute === 'unit-detail' || activeRoute === 'quiz-result';

  const bottomNavMode = hideBottomNav
    ? 'none'
    : isTeacherRoute || (activeRoute === 'guidelines' && state.activeRole === 'teacher')
    ? 'teacher'
    : 'student';

  return (
    <AppShell
      bottomNav={bottomNavMode}
      activeRoute={activeRoute}
      onNavigate={(r) => navigate(r)}
      noPaddingBottom={hideBottomNav}
    >
      {activeRoute === 'student-home' && (
        <StudentHomePage
          units={state.units}
          unreadRepliesCount={state.unreadRepliesCount}
          studentSubmission={state.studentSubmission}
          onNavigate={navigate}
          onLogout={handleLogout}
          onOpenNotifications={handleOpenNotifications}
        />
      )}

      {activeRoute === 'courses' && (
        <CoursesPage
          units={state.units}
          unreadRepliesCount={state.unreadRepliesCount}
          studentSubmission={state.studentSubmission}
          onNavigate={navigate}
          onOpenNotifications={handleOpenNotifications}
        />
      )}

      {activeRoute === 'unit-detail' && (
        <CourseUnitDetailPage
          unit={activeUnit}
          onBack={goBack}
          onNavigate={navigate}
          onUpdateProgress={updateUnitProgress}
        />
      )}

      {activeRoute === 'quiz' && (
        <QuizPlayPage onBack={goBack} onComplete={handleQuizComplete} onNavigate={navigate} />
      )}

      {activeRoute === 'quiz-result' && (
        <QuizResultPage attempt={state.lastQuizAttempt} onNavigate={navigate} />
      )}

      {activeRoute === 'guidelines' && <GuidelinesPage onBack={goBack} onToast={showToast} />}

      {activeRoute === 'assignment-submit' && (
        <AssignmentSubmitPage
          submission={state.studentSubmission}
          onBack={goBack}
          onSubmit={submitStudentAssignment}
          onNavigate={navigate}
          onToast={showToast}
        />
      )}

      {activeRoute === 'dialogue' && (
        <DialoguePage
          posts={state.dialoguePosts}
          onAddPost={addDialoguePost}
          onToggleHelpful={toggleHelpfulPost}
          onToast={showToast}
        />
      )}

      {activeRoute === 'growth' && (
        <GrowthLogPage
          logs={state.growthLogs}
          unreadRepliesCount={state.unreadRepliesCount}
          onAddLog={addGrowthLog}
          onUpdateLog={updateGrowthLog}
          onOpenNotifications={handleOpenNotifications}
          onToast={showToast}
        />
      )}

      {activeRoute === 'events' && (
        <CampusEventsPage
          events={state.events}
          onBack={goBack}
          onToggleRegister={toggleEventRegistration}
          onNavigate={navigate}
          onToast={showToast}
        />
      )}

      {activeRoute === 'teacher-dashboard' && (
        <TeacherDashboardPage
          questions={state.dialoguePosts}
          assignments={state.teacherAssignments}
          events={state.events}
          onReply={replyToDialoguePost}
          onNavigate={navigate}
          onSwitchToStudent={() => handleSelectRole('student')}
          onLogout={handleLogout}
          onToast={showToast}
        />
      )}

      {activeRoute === 'teacher-grading' && (
        <TeacherGradingPage
          assignments={state.teacherAssignments}
          onBack={() => navigate('teacher-dashboard')}
          onGrade={gradeTeacherAssignment}
          onToast={showToast}
        />
      )}

      {activeRoute === 'teacher-dialogue' && (
        <TeacherDialoguePage
          questions={state.dialoguePosts}
          onBack={() => navigate('teacher-dashboard')}
          onReply={replyToDialoguePost}
          onToast={showToast}
        />
      )}

      {activeRoute === 'teacher-events' && (
        <TeacherEventsPage
          events={state.events}
          onBack={() => navigate('teacher-dashboard')}
          onNavigate={navigate}
          onUpdateEvent={updateTeacherEvent}
          onToast={showToast}
        />
      )}

      {activeRoute === 'teacher-event-create' && (
        <TeacherCreateEventPage
          onBack={() => navigate('teacher-events')}
          onCreate={createTeacherEvent}
          onNavigate={navigate}
          onPreviewStudent={() => {
            setRole('student');
            navigate('events');
          }}
          onToast={showToast}
        />
      )}

      <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </AppShell>
  );
}
