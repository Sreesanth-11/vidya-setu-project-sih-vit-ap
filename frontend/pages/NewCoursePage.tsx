
import React, { useState } from 'react';
import type { Course, CourseTopic } from '../types';
import { Icon } from '../components/Icon';

interface NewCoursePageProps {
  onCreateCourse: (courseData: Omit<Course, 'id' | 'status' | 'completedDays' | 'topics'>) => void;
}

export const NewCoursePage: React.FC<NewCoursePageProps> = ({ onCreateCourse }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState(15);
  // FIX: Correctly type the `plan` state as an array of objects.
  // The original type was an invalid intersection `T & U[]` instead of `(T & U)[]`, causing multiple type errors.
  const [plan, setPlan] = useState<(Omit<CourseTopic, 'id' | 'completed' | 'tutorial' | 'notes' | 'videoUrl' | 'name'> & {name: string})[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePlan = () => {
    if (!title) {
      alert('Please provide a course title.');
      return;
    }
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      const generatedPlan = Array.from({ length: duration }, (_, i) => ({
        day: i + 1,
        name: `${title}: Day ${i+1} Topic`,
      }));
      setPlan(generatedPlan);
      setIsGenerating(false);
    }, 1500);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plan) {
        alert('Please generate a plan before saving.');
        return;
    }
    onCreateCourse({
        name: title,
        totalDays: duration,
    });
  };

  const inputStyle = "w-full p-3 bg-white border border-gray-200 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-brand-green-light focus:border-brand-green-light focus:outline-none placeholder-gray-400";
  const labelStyle = "text-sm font-medium text-gray-700 mb-1 block";

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-brand-text">Create a New Course with AI</h1>
        <p className="text-gray-500 mt-2">Describe your course, and let our AI assistant draft a curriculum for you.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: User Input */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
          <h2 className="text-xl font-bold text-brand-text">1. Course Details</h2>
          <div>
            <label htmlFor="title" className={labelStyle}>Course Title</label>
            <input id="title" type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Introduction to Python" className={inputStyle} required />
          </div>
          <div>
            <label htmlFor="description" className={labelStyle}>Description</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} placeholder="A brief summary of what this course is about." className={`${inputStyle} min-h-[120px]`} rows={4} required></textarea>
          </div>
          <div>
            <label htmlFor="duration" className={labelStyle}>Course Duration (in days)</label>
            <input id="duration" type="number" value={duration} onChange={e => setDuration(parseInt(e.target.value, 10) || 1)} min="1" max="90" className={inputStyle} required />
          </div>
        </div>

        {/* Right Side: AI Planner */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <h2 className="text-xl font-bold text-brand-text">2. AI Planner</h2>
            <p className="text-sm text-gray-500 mb-4">Generate a day-by-day topic plan.</p>
            <button
              type="button"
              onClick={handleGeneratePlan}
              disabled={isGenerating}
              className="w-full flex items-center justify-center bg-brand-green-light text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-wait"
            >
              <Icon name="wand" className="w-5 h-5 mr-2" />
              {isGenerating ? 'Generating...' : 'Generate Plan'}
            </button>
            <div className="mt-4 border-t border-gray-200 pt-4 flex-grow min-h-[200px] max-h-[300px] overflow-y-auto">
              {plan ? (
                <ul className="space-y-2">
                  {plan.map(topic => (
                    <li key={topic.day} className="p-3 bg-gray-50 rounded-lg text-sm">
                      <span className="font-bold text-gray-500">Day {topic.day}:</span> {topic.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center text-gray-400 h-full flex flex-col items-center justify-center">
                    <Icon name="course" className="w-16 h-16 mb-2"/>
                    <p>Your generated course plan will appear here.</p>
                </div>
              )}
            </div>
        </div>
        
        <div className="lg:col-span-2 text-center mt-4">
            <button 
              type="submit"
              className="bg-brand-green-dark text-white font-bold py-4 px-10 rounded-lg shadow-lg transition-transform hover:scale-105"
            >
              Save Course
            </button>
        </div>
      </form>
    </div>
  );
};
