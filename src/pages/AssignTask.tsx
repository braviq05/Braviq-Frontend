'use client';

import React, { useState } from 'react';
import { ChevronDown, Sparkles, X } from 'lucide-react';

interface AssignTaskProps {
  onGenerateTasks?: () => void;
}

const AssignTask: React.FC<AssignTaskProps> = ({ onGenerateTasks }) => {
  const [topicName, setTopicName] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [numTasks, setNumTasks] = useState<3 | 5 | 7 | 10>(5);
  const [selectedGroups, setSelectedGroups] = useState<string[]>(['NSHM Bca group', 'B.C ROY B-Tech group']);

  const difficultyOptions: Array<'Easy' | 'Medium' | 'Hard'> = ['Easy', 'Medium', 'Hard'];
  const taskOptions = [3, 5, 7, 10] as const;

  const handleRemoveGroup = (group: string) => {
    setSelectedGroups(selectedGroups.filter(g => g !== group));
  };

  const handleGenerateTasks = () => {
    if (onGenerateTasks) {
      onGenerateTasks();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f3ff] via-[#faf8ff] to-[#f0ecff]">
      {/* Header Breadcrumb */}
      <div className="pt-8 px-8">
        <div className="text-sm font-medium text-[#6366f1]">
          DASHBOARD <span className="mx-2">›</span> ASSIGN TASKS
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-12">
        {/* Progress Steps */}
        <div className="flex justify-between items-center mb-16">
          {[
            { number: 1, label: 'Topic', active: true },
            { number: 2, label: 'Review', active: false },
            { number: 3, label: 'Confirm', active: false },
          ].map((step) => (
            <div key={step.number} className="flex flex-col items-center">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg mb-3 transition-all duration-300 ${
                  step.active
                    ? 'bg-[#4f46e5] text-white shadow-lg shadow-indigo-400/50'
                    : 'bg-[#e0e7ff] text-[#a5b4fc]'
                }`}
              >
                {step.number}
              </div>
              <span className={`text-sm font-medium ${step.active ? 'text-[#4f46e5]' : 'text-gray-400'}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-xl shadow-indigo-100/40 p-10">
          {/* Card Header */}
          <div className="flex items-start gap-4 mb-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4f46e5] to-[#6366f1] flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Assign Tasks to Students</h1>
              <p className="text-gray-600 text-base mt-2">
                Define the parameters for AI-generated assignments.
              </p>
            </div>
          </div>

          {/* Form Section */}
          <div className="space-y-8">
            {/* Topic Name Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">Topic Name</label>
              <input
                type="text"
                placeholder="e.g. Advanced Trigonometry Applications"
                value={topicName}
                onChange={(e) => setTopicName(e.target.value)}
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20 transition-all duration-300"
              />
            </div>

            {/* Difficulty Level */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">Difficulty Level</label>
              <div className="grid grid-cols-3 gap-4">
                {difficultyOptions.map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`py-3 px-4 rounded-xl font-semibold transition-all duration-300 border-2 ${
                      difficulty === level
                        ? 'bg-[#4f46e5] text-white border-[#4f46e5] shadow-lg shadow-indigo-400/30'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {level === 'Medium' && difficulty === level && (
                      <span className="inline-block mr-2">✓</span>
                    )}
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Number of Tasks */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">Number of Tasks</label>
              <div className="flex gap-3">
                {taskOptions.map((num) => (
                  <button
                    key={num}
                    onClick={() => setNumTasks(num as 3 | 5 | 7 | 10)}
                    className={`w-14 h-14 rounded-full font-bold text-sm transition-all duration-300 border-2 flex items-center justify-center ${
                      numTasks === num
                        ? 'bg-[#4f46e5] text-white border-[#4f46e5] shadow-lg shadow-indigo-400/30'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Assign To Groups */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-3">Assign To</label>
              <div className="relative">
                <div className="flex flex-wrap gap-2 p-3 border-2 border-gray-200 rounded-xl bg-white focus-within:border-[#4f46e5] focus-within:ring-2 focus-within:ring-[#4f46e5]/20 transition-all duration-300">
                  {selectedGroups.map((group) => (
                    <div
                      key={group}
                      className="flex items-center gap-2 bg-gradient-to-r from-[#f3e8ff] to-[#ede9fe] px-3 py-1.5 rounded-lg"
                    >
                      <span className="text-sm font-medium text-[#4f46e5]">{group}</span>
                      <button
                        onClick={() => handleRemoveGroup(group)}
                        className="text-[#6366f1] hover:text-[#4f46e5] transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <input
                    type="text"
                    placeholder="Add more groups..."
                    className="flex-1 outline-none text-gray-900 placeholder-gray-400 min-w-max"
                  />
                  <button className="text-gray-400 hover:text-gray-600 transition-colors ml-auto">
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerateTasks}
            className="w-full mt-10 bg-gradient-to-r from-[#4f46e5] to-[#6366f1] text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg shadow-indigo-400/40 hover:shadow-xl hover:shadow-indigo-400/50 hover:from-[#4338ca] hover:to-[#5558d3] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Generate Tasks with AI
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignTask;
