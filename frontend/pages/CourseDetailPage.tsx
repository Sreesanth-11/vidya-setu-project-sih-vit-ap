import React, { useState, useMemo } from 'react';
import type { Course, Page } from '../types';
import { ProgressBar } from '../components/ProgressBar';
import { Icon } from '../components/Icon';

interface CourseDetailPageProps {
  course: Course;
  onNavigate: (page: Page, params?: any) => void;
}

const TopicItem: React.FC<{ day: number; name: string; isCompleted: boolean; isActive: boolean; onClick: () => void }> = ({ day, name, isCompleted, isActive, onClick }) => (
  <button onClick={onClick} className={`w-full text-left p-4 rounded-lg flex items-center space-x-4 transition-all duration-200 ${isActive ? 'bg-brand-green-light/20 shadow-inner' : 'hover:bg-gray-100 hover:translate-x-1'}`}>
    <div className="flex-1">
      <div className="text-xs text-gray-500">Day: {String(day).padStart(2, '0')}</div>
      <div className="font-semibold text-brand-text">{name}</div>
    </div>
    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${isCompleted ? 'bg-brand-green-light' : 'bg-red-500'}`}>
        {isCompleted ? <Icon name="check" className="w-4 h-4 text-white" /> : <Icon name="cross" className="w-3 h-3 text-white" />}
    </div>
  </button>
);


export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({ course, onNavigate }) => {
    const firstUncompletedDay = useMemo(() => {
      const topic = course.topics.find(t => !t.completed);
      return topic ? topic.day : 1;
    }, [course.topics]);
    
    const [activeDay, setActiveDay] = useState<number>(firstUncompletedDay);

    const progress = course.totalDays > 0 ? (course.completedDays / course.totalDays) * 100 : 0;
    const activeTopic = course.topics.find(t => t.day === activeDay);

    if (!activeTopic) {
        return <div className="text-center p-8">Topic not found.</div>;
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
                <div className="flex justify-between items-center">
                    <div>
                        <span className="text-gray-500">Course Name:</span>
                        <h2 className="text-xl font-bold text-brand-text">{course.name}</h2>
                    </div>
                    <div>
                        <span className="text-gray-500">Progress:</span>
                        <p className="font-semibold text-brand-green-dark">{course.completedDays} Days of {course.totalDays} Days</p>
                    </div>
                </div>
                <ProgressBar value={progress} className="mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 h-fit">
                    <div className="space-y-2 max-h-[600px] overflow-y-auto">
                        {course.topics.map(topic => (
                            <TopicItem 
                                key={topic.id}
                                day={topic.day}
                                name={topic.name}
                                isCompleted={topic.completed}
                                isActive={activeDay === topic.day}
                                onClick={() => setActiveDay(topic.day)}
                            />
                        ))}
                    </div>
                </div>
                
                <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold text-brand-text">Topic: {activeTopic.name}</h3>
                        <span className="font-semibold text-gray-500">Day: {String(activeTopic.day).padStart(2, '0')}</span>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-2">Tutorial</h4>
                        {activeTopic.videoUrl ? (
                            <div className="aspect-video mb-4">
                                <iframe 
                                    className="w-full h-full rounded-lg"
                                    src={activeTopic.videoUrl} 
                                    title="YouTube video player" 
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen>
                                </iframe>
                            </div>
                        ) : (
                            <div className="bg-gray-100 rounded-lg p-4 min-h-[200px] text-gray-700">
                                This tutorial is text-based. No video available for this topic.
                            </div>
                        )}
                        <p className="text-gray-600 mt-4 whitespace-pre-line">{activeTopic.tutorial}</p>
                    </div>

                    <div className="mt-6">
                         <h4 className="font-bold text-lg mb-2">Notes</h4>
                        <textarea 
                            className="w-full bg-white border border-gray-200 rounded-lg p-4 min-h-[150px] text-gray-700 transition-colors duration-200 focus:ring-2 focus:ring-brand-green-light focus:border-brand-green-light focus:outline-none placeholder-gray-400"
                            defaultValue={activeTopic.notes}
                            placeholder="Add your personal notes here..."
                        />
                    </div>
                    
                    <div className="text-right mt-6">
                        <button 
                            onClick={() => onNavigate('test', { courseId: course.id, day: activeDay })}
                            className="bg-brand-green-light text-white font-semibold py-3 px-6 rounded-lg shadow transition-transform hover:scale-105 flex items-center ml-auto"
                        >
                            <Icon name="edit" className="w-4 h-4 mr-2" />
                            Take Test
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};