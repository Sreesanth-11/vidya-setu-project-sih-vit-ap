
import React from 'react';
import type { Course, Page } from '../types';
import { Icon } from './Icon';
import { ProgressBar } from './ProgressBar';

interface CourseCardProps {
  course: Course;
  onNavigate: (page: Page, params: { courseId: string }) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onNavigate }) => {
  const progress = course.totalDays > 0 ? (course.completedDays / course.totalDays) * 100 : 0;
  const isCompleted = course.status === 'completed';

  return (
    <div className="bg-white rounded-2xl p-6 flex items-center space-x-6 shadow-sm border border-gray-100">
      <div className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center ${isCompleted ? 'bg-brand-green-light' : 'bg-brand-green-light/20'}`}>
        {isCompleted ? (
            <Icon name="check" className="w-8 h-8 text-white" />
        ) : (
            <Icon name="course" className="w-8 h-8 text-brand-green-dark" />
        )}
      </div>
      <div className="flex-grow">
        <h3 className="font-bold text-lg text-brand-text">{course.name}</h3>
        <div className="text-sm text-gray-500 mt-1">
          <span>Day {course.completedDays} of {course.totalDays}</span>
          <span className="mx-2">•</span>
          <span>{progress.toFixed(0)}% courses are completed</span>
        </div>
        <ProgressBar value={progress} className="mt-3" />
      </div>
      <button 
        onClick={() => onNavigate('course-detail', { courseId: course.id })}
        className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-transform hover:scale-105 ${
            isCompleted 
            ? 'bg-gray-200 text-gray-600 cursor-not-allowed'
            : 'bg-brand-green-light text-white shadow'
        }`}
        disabled={isCompleted}
      >
        {isCompleted ? 'Completed' : 'Continue'}
      </button>
    </div>
  );
};
