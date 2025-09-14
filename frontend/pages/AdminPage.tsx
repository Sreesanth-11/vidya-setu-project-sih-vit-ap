import React, { useState } from 'react';
import type { User, Course } from '../types';
import { Icon } from '../components/Icon';

interface AdminPageProps {
  users: User[];
  courses: Course[];
}

const TabButton: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-6 py-2 rounded-full font-semibold transition-colors ${
      isActive ? 'bg-brand-green-dark text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
    }`}
  >
    {label}
  </button>
);

const ActionButton: React.FC<{ icon: 'edit' | 'trash'; onClick: () => void, color: string }> = ({ icon, onClick, color }) => (
    <button onClick={onClick} className={`p-2 rounded-md ${color} transition-colors`}>
        <Icon name={icon} className="w-4 h-4 text-white" />
    </button>
);

export const AdminPage: React.FC<AdminPageProps> = ({ users, courses }) => {
  const [activeTab, setActiveTab] = useState<'users' | 'courses'>('users');

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-brand-text mb-2">Admin Panel</h1>
      <p className="text-gray-500 mb-8">Manage users and courses on the platform.</p>

      <div className="flex space-x-4 mb-8">
        <TabButton label="User Management" isActive={activeTab === 'users'} onClick={() => setActiveTab('users')} />
        <TabButton label="Course Management" isActive={activeTab === 'courses'} onClick={() => setActiveTab('courses')} />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        {activeTab === 'users' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Users ({users.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3">User</th>
                    <th scope="col" className="px-6 py-3">Role</th>
                    <th scope="col" className="px-6 py-3">Streak</th>
                    <th scope="col" className="px-6 py-3">Coins</th>
                    <th scope="col" className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id} className="bg-white border-b hover:bg-gray-50">
                      <th scope="row" className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap">
                        <img className="w-10 h-10 rounded-full" src={user.avatarUrl} alt={`${user.name} avatar`} />
                        <div className="pl-3">
                          <div className="text-base font-semibold">{user.name}</div>
                          <div className="font-normal text-gray-500">{user.email}</div>
                        </div>
                      </th>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold">{user.streak} days</td>
                      <td className="px-6 py-4 font-semibold">{user.coins}</td>
                      <td className="px-6 py-4">
                         <div className="flex space-x-2">
                            <ActionButton icon="edit" onClick={() => alert(`Edit ${user.name}`)} color="bg-blue-500 hover:bg-blue-600"/>
                            <ActionButton icon="trash" onClick={() => alert(`Delete ${user.name}`)} color="bg-red-500 hover:bg-red-600"/>
                         </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
           <div>
            <h2 className="text-xl font-bold mb-4">Courses ({courses.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3">Course Name</th>
                    <th scope="col" className="px-6 py-3">Status</th>
                    <th scope="col" className="px-6 py-3">Progress</th>
                    <th scope="col" className="px-6 py-3">Total Days</th>
                    <th scope="col" className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(course => (
                    <tr key={course.id} className="bg-white border-b hover:bg-gray-50">
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{course.name}</th>
                      <td className="px-6 py-4">
                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${course.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {course.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">{course.completedDays} / {course.totalDays}</td>
                      <td className="px-6 py-4">{course.totalDays}</td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                           <ActionButton icon="edit" onClick={() => alert(`Edit ${course.name}`)} color="bg-blue-500 hover:bg-blue-600"/>
                           <ActionButton icon="trash" onClick={() => alert(`Delete ${course.name}`)} color="bg-red-500 hover:bg-red-600"/>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};