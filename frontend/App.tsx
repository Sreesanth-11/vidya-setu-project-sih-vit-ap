import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { TestPage } from './pages/TestPage';
import { ResultsPage } from './pages/ResultsPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { StorePage } from './pages/StorePage';
import { NewCoursePage } from './pages/NewCoursePage';
import { DUMMY_USER, DUMMY_COURSES, DUMMY_QUIZ, DUMMY_STORE_ITEMS } from './constants';
import type { Page, Route, TestResult, User, Course } from './types';

const App: React.FC = () => {
  const [route, setRoute] = useState<Route>({ page: 'login' });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(DUMMY_USER);
  const [courses, setCourses] = useState<Course[]>(DUMMY_COURSES);
  const [lastTestResult, setLastTestResult] = useState<TestResult | null>(null);

  const handleNavigate = useCallback((page: Page, params?: any) => {
    setRoute({ page, params });
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = useCallback((email: string, pass: string) => {
    console.log(`Logging in with ${email}`);
    setIsAuthenticated(true);
    handleNavigate('home');
  }, [handleNavigate]);

  const handleSignup = useCallback((details: any) => {
    console.log('Signing up with details:', details);
    setIsAuthenticated(true);
    handleNavigate('home');
  }, [handleNavigate]);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    handleNavigate('login');
  }, [handleNavigate]);
  
  const handleRedeem = useCallback((itemId: string, cost: number) => {
    if (currentUser.coins >= cost) {
      alert(`You have redeemed item ${itemId}!`);
      setCurrentUser(prevUser => ({...prevUser, coins: prevUser.coins - cost}));
    } else {
      alert("You don't have enough coins!");
    }
  }, [currentUser]);

  const handleTestComplete = useCallback((result: TestResult) => {
    setLastTestResult(result);
    setCurrentUser(prevUser => ({...prevUser, coins: prevUser.coins + result.coinsEarned }));
  }, []);

  const handleCreateCourse = useCallback((newCourseData: Omit<Course, 'id' | 'status' | 'completedDays' | 'topics'>) => {
    const newCourse: Course = {
      id: `course-${Date.now()}`,
      ...newCourseData,
      completedDays: 0,
      status: 'ongoing',
      topics: Array.from({ length: newCourseData.totalDays }, (_, i) => ({
        id: `topic-${i + 1}-${Date.now()}`,
        day: i + 1,
        name: `Topic for Day ${i + 1}`,
        completed: false,
        videoUrl: undefined,
        tutorial: `Auto-generated tutorial for ${newCourseData.name} - Day ${i + 1}.`,
        notes: `Auto-generated notes for ${newCourseData.name} - Day ${i + 1}.`,
      })),
    };

    setCourses(prevCourses => [newCourse, ...prevCourses]);
    alert(`Course "${newCourse.name}" created!`);
    handleNavigate('courses');
  }, [handleNavigate]);


  const renderPage = () => {
    if (!isAuthenticated) {
        switch(route.page) {
            case 'login':
                return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;
            case 'signup':
                return <SignupPage onSignup={handleSignup} onNavigate={handleNavigate} />;
            default:
                return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;
        }
    }

    switch (route.page) {
      case 'home':
        return <HomePage user={currentUser} courses={courses} onNavigate={handleNavigate} />;
      case 'courses':
        return <CoursesPage courses={courses} onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfilePage user={currentUser} courses={courses} onNavigate={handleNavigate as any} />;
      case 'store':
        return <StorePage user={currentUser} items={DUMMY_STORE_ITEMS} onRedeem={handleRedeem} />;
      case 'new-course':
        return <NewCoursePage onCreateCourse={handleCreateCourse} />;
      case 'course-detail':
        const course = courses.find(c => c.id === route.params?.courseId);
        if (course) {
          return <CourseDetailPage course={course} onNavigate={handleNavigate} />;
        }
        return <div>Course not found</div>;
       case 'test':
        const testCourse = courses.find(c => c.id === route.params?.courseId);
        if (testCourse && route.params?.day) {
          return <TestPage course={testCourse} day={route.params.day} questions={DUMMY_QUIZ} onTestComplete={handleTestComplete} onNavigate={handleNavigate}/>;
        }
        return <div>Test not found</div>;
      case 'results':
        if(lastTestResult) {
            return <ResultsPage result={lastTestResult} questions={DUMMY_QUIZ} onNavigate={handleNavigate}/>
        }
        return <div>No results to display.</div>;
      default:
        return <HomePage user={currentUser} courses={courses} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-bg text-brand-text">
      {isAuthenticated && <Header user={currentUser} activePage={route.page} onNavigate={handleNavigate} onLogout={handleLogout}/>}
      <main className="flex-grow">
        {renderPage()}
      </main>
      {isAuthenticated && <Footer />}
    </div>
  );
};

export default App;