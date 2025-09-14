import React, { useState } from 'react';
import type { Course, Page } from '../types';
import { CourseCard } from '../components/CourseCard';
import { Icon } from '../components/Icon';
import { Pagination } from '../components/Pagination';

interface CoursesPageProps {
  courses: Course[];
  onNavigate: (page: Page, params?: { courseId: string }) => void;
}

const CreateCourseCard: React.FC<{ onNavigate: (page: 'new-course') => void }> = ({ onNavigate }) => (
  <button 
    onClick={() => onNavigate('new-course')}
    className="bg-white/50 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center text-gray-500 hover:bg-white hover:border-brand-green-light hover:text-brand-green-dark transition-all duration-300 group min-h-[170px]"
  >
    <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gray-200 group-hover:bg-brand-green-light/20 mb-4 transition-colors">
      <Icon name="plus" className="w-8 h-8 text-gray-400 group-hover:text-brand-green-dark" />
    </div>
    <h3 className="font-bold text-lg">Create a New Course</h3>
    <p className="text-sm mt-1">Use our AI Planner to build your curriculum.</p>
  </button>
);


export const CoursesPage: React.FC<CoursesPageProps> = ({ courses, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'ongoing' | 'completed'>('ongoing');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  const showCreateCard = activeTab === 'ongoing';
  const itemsPerPage = showCreateCard ? 5 : 6;

  const filteredCourses = courses
    .filter(course => course.status === activeTab)
    .filter(course => course.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleTabClick = (tab: 'ongoing' | 'completed') => {
    setActiveTab(tab);
    setCurrentPage(1);
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8">
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search the Courses"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-brand-green-light focus:border-brand-green-light focus:outline-none placeholder-gray-400"
          />
          <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
        <button className="bg-brand-green-light text-white font-semibold py-3 px-8 rounded-lg shadow transition-transform hover:scale-105">
          Search
        </button>
      </div>

      <div className="flex justify-center mb-8">
        <div className="flex space-x-2 bg-gray-200 p-1 rounded-lg">
          <button
            onClick={() => handleTabClick('ongoing')}
            className={`px-8 py-2 rounded-md font-semibold text-sm transition-colors ${
              activeTab === 'ongoing' ? 'bg-white shadow' : 'text-gray-600'
            }`}
          >
            Ongoing Courses
          </button>
          <button
            onClick={() => handleTabClick('completed')}
            className={`px-8 py-2 rounded-md font-semibold text-sm transition-colors ${
              activeTab === 'completed' ? 'bg-white shadow' : 'text-gray-600'
            }`}
          >
            Completed Courses
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {showCreateCard && <CreateCourseCard onNavigate={onNavigate as any} />}
        {paginatedCourses.length > 0 ? (
          paginatedCourses.map(course => <CourseCard key={course.id} course={course} onNavigate={onNavigate} />)
        ) : (
          <p className="text-center text-gray-500 py-12">No courses found.</p>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};