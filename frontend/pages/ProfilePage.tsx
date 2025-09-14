import React from 'react';
import type { User, Course } from '../types';
import { Icon } from '../components/Icon';
import { CourseCard } from '../components/CourseCard';

interface ProfilePageProps {
  user: User;
  courses: Course[];
  onNavigate: (page: 'course-detail', params: { courseId: string }) => void;
}

const StatCard: React.FC<{ label: string, value: string | number, icon: 'fire' | 'coin' | 'course' }> = ({ label, value, icon }) => {
    const colors = {
        fire: 'bg-orange-100 text-orange-600',
        coin: 'bg-yellow-100 text-yellow-600',
        course: 'bg-green-100 text-green-600'
    }
    return (
        <div className="bg-white p-4 rounded-lg flex items-center space-x-4 border border-gray-100">
            <div className={`p-3 rounded-full ${colors[icon]}`}>
                <Icon name={icon} className="w-6 h-6"/>
            </div>
            <div>
                <p className="text-gray-500 text-sm">{label}</p>
                <p className="font-bold text-xl">{value}</p>
            </div>
        </div>
    );
};

const InfoField: React.FC<{ label: string, value: string | undefined }> = ({ label, value }) => (
    <div>
        <label className="text-sm text-gray-500">{label}</label>
        <p className="text-md font-medium text-brand-text mt-1">{value || 'Not specified'}</p>
    </div>
);


export const ProfilePage: React.FC<ProfilePageProps> = ({ user, courses, onNavigate }) => {
  const ongoingCourses = courses.filter(c => c.status === 'ongoing');
  const completedCourses = courses.filter(c => c.status === 'completed');

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
                {/* User Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <div className="relative inline-block">
                        <img 
                            src={user.avatarUrl} 
                            alt="User Avatar"
                            className="w-32 h-32 rounded-full border-4 border-brand-green-light"
                        />
                        <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow border border-gray-200 hover:bg-gray-100 transition-transform hover:scale-110">
                            <Icon name="edit" className="w-5 h-5 text-brand-green-dark" />
                        </button>
                    </div>
                    <h2 className="text-2xl font-bold mt-4">{user.name}</h2>
                    <p className="text-gray-500">{user.email}</p>
                    <div className="mt-6 grid grid-cols-3 gap-4">
                        <div className="text-center">
                            <p className="font-bold text-2xl">{user.streak}</p>
                            <p className="text-sm text-gray-500">Streak</p>
                        </div>
                        <div className="text-center">
                            <p className="font-bold text-2xl">{user.coins}</p>
                            <p className="text-sm text-gray-500">Coins</p>
                        </div>
                        <div className="text-center">
                            <p className="font-bold text-2xl">{completedCourses.length}</p>
                            <p className="text-sm text-gray-500">Done</p>
                        </div>
                    </div>
                </div>

                {/* About Me */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold">About Me</h3>
                        <button className="text-gray-400 hover:text-brand-green-dark">
                            <Icon name="edit" className="w-5 h-5"/>
                        </button>
                    </div>
                    <div className="space-y-4">
                        <InfoField label="Education" value={user.education} />
                        <InfoField label="Language" value={user.language} />
                    </div>
                     <div className="mt-4">
                        <h4 className="text-sm text-gray-500 mb-2">Interests</h4>
                        <div className="flex flex-wrap gap-2">
                            {user.interests?.map(interest => (
                                <span key={interest} className="bg-brand-green-light/20 text-brand-green-dark text-xs font-semibold px-2.5 py-1 rounded-full">{interest}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-4">Enrolled Courses</h3>
                <div className="space-y-4">
                    {ongoingCourses.length > 0 ? (
                        ongoingCourses.map(course => <CourseCard key={course.id} course={course} onNavigate={onNavigate} />)
                    ) : (
                        <p className="text-center text-gray-500 py-8">No ongoing courses.</p>
                    )}
                </div>

                <h3 className="text-xl font-bold mt-8 mb-4">Completed Courses</h3>
                 <div className="space-y-4">
                    {completedCourses.length > 0 ? (
                        completedCourses.map(course => <CourseCard key={course.id} course={course} onNavigate={onNavigate} />)
                    ) : (
                        <p className="text-center text-gray-500 py-8">No completed courses yet.</p>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};