import React from 'react';
import { CourseCard } from '../components/CourseCard';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ProgressBar';
import type { User, Course, Page } from '../types';

interface HomePageProps {
  user: User;
  courses: Course[];
  onNavigate: (page: Page, params?: { courseId: string }) => void;
}

const WelcomeBanner: React.FC<{ user: User, onNavigate: (page: Page) => void }> = ({ user, onNavigate }) => (
  <div className="flex flex-col md:flex-row justify-between items-center bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
    <div className="flex-1">
      <h1 className="text-3xl font-bold text-brand-text">Welcome, {user.name}!</h1>
      <p className="text-gray-500 mt-2">Nice Going Student we are Proud of You!</p>
      <div className="mt-4">
          <span className="text-sm font-medium text-gray-600">50% courses are completed</span>
          <ProgressBar value={50} className="mt-2" />
      </div>
      <button onClick={() => onNavigate('new-course')} className="mt-6 bg-brand-green-light text-white font-semibold py-3 px-6 rounded-lg shadow transition-transform hover:scale-105">
        Create a New Course
      </button>
    </div>
    <div className="flex-shrink-0 mt-8 md:mt-0 md:ml-8">
      <img src="https://i.imgur.com/3DoA97s.png" alt="Student under tree" className="w-64 h-auto"/>
    </div>
  </div>
);

const StatsSection: React.FC<{ user: User }> = ({ user }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
        <div className="bg-orange-100 p-3 rounded-full">
            <Icon name="fire" className="w-8 h-8 text-orange-500" />
        </div>
        <div>
            <div className="text-2xl font-bold text-brand-text">{user.streak} Days Streak</div>
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
         <div className="bg-yellow-100 p-3 rounded-full">
            <Icon name="coin" className="w-8 h-8 text-yellow-500" />
        </div>
        <div>
            <div className="text-2xl font-bold text-brand-text">{user.coins} Vidya Coins</div>
        </div>
      </div>
    </div>
);

const CourseSection: React.FC<{ title: string; courses: Course[]; onNavigate: HomePageProps['onNavigate'] }> = ({ title, courses, onNavigate }) => (
  <div className="bg-white/50 p-8 rounded-2xl shadow-sm border border-gray-100">
    <h2 className="text-2xl font-bold text-brand-text mb-6">{title}</h2>
    <div className="space-y-4">
      {courses.slice(0, 4).map(course => (
        <CourseCard key={course.id} course={course} onNavigate={onNavigate} />
      ))}
    </div>
    <div className="text-center mt-6">
      <button onClick={() => onNavigate('courses')} className="bg-white border border-gray-200 text-brand-green-dark font-semibold py-2 px-5 rounded-lg shadow-sm hover:bg-gray-50 transition-colors flex items-center justify-center mx-auto">
        Know More <Icon name="chevronDown" className="w-5 h-5 ml-1" />
      </button>
    </div>
  </div>
);


export const HomePage: React.FC<HomePageProps> = ({ user, courses, onNavigate }) => {
  const inProgressCourses = courses.filter(c => c.status === 'ongoing');
  const completedCourses = courses.filter(c => c.status === 'completed');

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <WelcomeBanner user={user} onNavigate={onNavigate} />
      <StatsSection user={user} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CourseSection title="In Progress Courses" courses={inProgressCourses} onNavigate={onNavigate} />
        <CourseSection title="Completed Courses" courses={completedCourses} onNavigate={onNavigate} />
      </div>
    </div>
  );
};