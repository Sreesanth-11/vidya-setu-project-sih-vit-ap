import React, { useState, useEffect } from 'react';
import { Icon } from '../components/Icon';
import type { Page } from '../types';

interface SignupPageProps {
  onSignup: (details: any) => void;
  onNavigate: (page: Page) => void;
}

const StepIndicator: React.FC<{ currentStep: number; totalSteps: number }> = ({ currentStep, totalSteps }) => (
    <div className="flex items-center justify-center space-x-2 mb-6">
        {Array.from({ length: totalSteps }).map((_, i) => (
            <div
                key={i}
                className={`w-10 h-2 rounded-full transition-colors ${i + 1 <= currentStep ? 'bg-brand-green-light' : 'bg-gray-200'}`}
            />
        ))}
    </div>
);

export const SignupPage: React.FC<SignupPageProps> = ({ onSignup, onNavigate }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    education: '',
    language: '',
    interests: [] as string[],
  });

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };
  
  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
        ...prev,
        interests: prev.interests.includes(interest) 
            ? prev.interests.filter(i => i !== interest)
            : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignup(formData);
  };

  const interestOptions = ['Web Development', 'Mobile App Development', 'Data Science', 'UI/UX Design', 'Cybersecurity', 'Blockchain'];
  
  const renderStep = () => {
    const inputStyle = "mt-1 w-full p-3 bg-white border border-gray-200 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-brand-green-light focus:border-brand-green-light focus:outline-none placeholder-gray-400";
    
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Create Your Account</h2>
            <div>
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className={inputStyle} placeholder="John Doe" required />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputStyle} placeholder="you@example.com" required />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className={inputStyle} placeholder="••••••••" required />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Personalize Your Experience</h2>
            <div>
              <label className="text-sm font-medium text-gray-700">Highest Education Level</label>
              <select name="education" value={formData.education} onChange={handleChange} className={inputStyle}>
                <option value="">Select...</option>
                <option value="high-school">High School</option>
                <option value="bachelors">Bachelor's Degree</option>
                <option value="masters">Master's Degree</option>
                <option value="phd">PhD</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Preferred Language</label>
              <select name="language" value={formData.language} onChange={handleChange} className={inputStyle}>
                <option value="">Select Language...</option>
                <option value="english">English</option>
                <option value="hindi">Hindi (हिन्दी)</option>
                <option value="bengali">Bengali (বাংলা)</option>
                <option value="telugu">Telugu (తెలుగు)</option>
                <option value="marathi">Marathi (मराठी)</option>
                <option value="tamil">Tamil (தமிழ்)</option>
                <option value="gujarati">Gujarati (ગુજરાતી)</option>
                <option value="kannada">Kannada (ಕನ್ನಡ)</option>
                <option value="malayalam">Malayalam (മലയാളം)</option>
                <option value="punjabi">Punjabi (ਪੰਜਾਬੀ)</option>
              </select>
            </div>
          </div>
        );
      case 3:
        return (
          <div>
            <h2 className="text-xl font-bold">What are you interested in?</h2>
            <p className="text-sm text-gray-500 mb-4">Select at least one.</p>
            <div className="flex flex-wrap gap-3">
              {interestOptions.map(interest => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => handleInterestToggle(interest)}
                  className={`px-4 py-2 rounded-full font-semibold border-2 transition-colors ${formData.interests.includes(interest) ? 'bg-brand-green-light text-white border-brand-green-light' : 'bg-white text-gray-700 border-gray-300'}`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4 py-8">
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl w-full">
         <div className="w-full max-w-md mx-auto">
             <div className="text-center mb-8">
                 <div className="flex items-center justify-center space-x-2 cursor-pointer mb-4">
                    <Icon name="logo" className="w-12 h-12" />
                    <span className="text-3xl font-bold text-brand-green-dark">Vidya Setu</span>
                </div>
            </div>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <StepIndicator currentStep={step} totalSteps={3} />
                <div className="min-h-[250px]">{renderStep()}</div>
                <div className="mt-6 flex justify-between items-center">
                    {step > 1 ? (
                        <button type="button" onClick={handleBack} className="font-semibold text-gray-600 hover:text-brand-text">Back</button>
                    ) : <div></div>}
                    
                    {step < 3 ? (
                        <button type="button" onClick={handleNext} className="bg-brand-green-light text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-transform hover:scale-105">Next</button>
                    ) : (
                        <button type="submit" className="bg-brand-green-dark text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-transform hover:scale-105">Finish Signup</button>
                    )}
                </div>
                <p className="text-center text-sm text-gray-600 mt-6">
                    Already have an account?{' '}
                    <button type="button" onClick={() => onNavigate('login')} className="font-semibold text-brand-green-dark hover:underline">
                        Log in
                    </button>
                </p>
            </form>
        </div>
        <div className="hidden md:block">
          <img src="https://i.imgur.com/U227y9V.png" alt="Person on a stack of books" className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
};