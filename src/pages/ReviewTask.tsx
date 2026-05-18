import { Plus, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ReviewTask() {
  const [students, setStudents] = useState({
    nshm: false,
    bcroy: false,
  });

  const tasks = [
    {
      id: "01",
      title: "Advanced Market Analysis Pitch",
      type: "Speaking",
      duration: "15m",
      description:
        "Prepare a 5–minute presentation focusing on the Q3 retail trends and consumer behavior shifts in Western…",
    },
    {
      id: "02",
      title: "Customer Objection Handling",
      type: "Written",
      duration: "25m",
      description:
        "Draft responses to three common customer objections regarding pricing and implementation timelines for the…",
    },
    {
      id: "03",
      title: "Weekly Performance Reflection",
      type: "Speaking",
      duration: "10m",
      description:
        "Record a short summary of your biggest achievement this week and one area where you need more training…",
    },
  ];

  const getTypeColor = (type: string) => {
    if (type === "Speaking") return "bg-indigo-100 text-indigo-600";
    if (type === "Written") return "bg-teal-100 text-teal-600";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="w-full flex flex-col h-screen overflow-hidden">
      {/* HEADER - Fixed at top */}
      <div className="flex-shrink-0 bg-[#EEF4FF]  p-4 md:p-8 pb-4 md:pb-6">
        {/* Mobile Header */}
        <div className="md:hidden mb-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Review & Finalize Tasks
              </h1>
            </div>
          </div>
          <div className="text-xs text-slate-500 overflow-x-auto whitespace-nowrap">
            <span>DASHBOARD</span>
            <span className="mx-1">›</span>
            <span>ASSIGN TASKS</span>
            <span className="mx-1">›</span>
            <span className="font-semibold text-indigo-600">REVIEW TASKS</span>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:block">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
                <span>DASHBOARD</span>
                <span>›</span>
                <span>ASSIGN TASKS</span>
                <span>›</span>
                <span className="font-semibold text-indigo-600">REVIEW TASKS</span>
              </div>
              <h1 className="text-3xl font-bold text-slate-900">
                Review & Finalize Tasks
              </h1>
            </div>

            {/* Buttons - Desktop Inline */}
            <div className="flex gap-3 ml-4 flex-shrink-0">
              <button className="flex items-center gap-2 rounded-lg border-2 border-slate-300 bg-slate-100 px-6 py-3 font-semibold text-slate-600 text-sm transition-all hover:bg-slate-200 whitespace-nowrap">
                <CheckCircle2 size={20} className="text-teal-500 flex-shrink-0" />
                <span>Select Students</span>
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white text-sm transition-all hover:bg-indigo-700 whitespace-nowrap">
                <div className="flex items-center justify-center w-5 h-5 bg-white rounded text-indigo-600 text-xs font-bold flex-shrink-0">
                  2
                </div>
                <span>Review Tasks</span>
              </button>
            </div>
          </div>
        </div>

        {/* Buttons - Mobile */}
        <div className="flex gap-2 mt-4 md:hidden flex-wrap justify-between">
          <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border-2 border-slate-300 bg-slate-100 px-3 py-2 font-semibold text-slate-600 text-xs transition-all hover:bg-slate-200">
            <CheckCircle2 size={16} className="text-teal-500 flex-shrink-0" />
            <span className="hidden sm:inline">Select Students</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 font-semibold text-white text-xs transition-all hover:bg-indigo-700">
            <div className="flex items-center justify-center w-4 h-4 bg-white rounded text-indigo-600 text-xs font-bold flex-shrink-0">
              2
            </div>
            <span className="hidden sm:inline">Review</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 pt-4 md:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* LEFT SECTION - GENERATED TASKS */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="mb-4 md:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                Generated Tasks{" "}
                <span className="text-indigo-600">({tasks.length})</span>
              </h2>
              <button className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold text-sm md:text-base">
                <Plus size={18} className="md:size-5" />
                <span>Add Task</span>
              </button>
            </div>

            {/* TASKS LIST */}
            <div className="space-y-3 md:space-y-4">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="rounded-lg md:rounded-xl border border-slate-200 bg-white p-4 md:p-6 transition-all hover:shadow-lg hover:border-slate-300"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                    {/* TASK NUMBER */}
                    <div className="flex-shrink-0 h-10 w-10 md:h-12 md:w-12 flex items-center justify-center rounded-lg bg-indigo-100 font-bold text-indigo-600 text-base md:text-lg">
                      {task.id}
                    </div>

                    {/* TASK CONTENT + METADATA */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-2 md:gap-4 sm:justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="mb-1 text-base md:text-lg font-semibold text-slate-900 break-words">
                            {task.title}
                          </h3>
                          <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                            {task.description}
                          </p>
                        </div>

                        {/* TASK METADATA - Inline Right (Speaking & 15m beside each other) */}
                        <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
                          <span
                            className={`inline-flex items-center rounded-full px-2 md:px-3 py-1 text-xs md:text-sm font-semibold ${getTypeColor(
                              task.type
                            )}`}
                          >
                            {task.type}
                          </span>
                          <div className="flex items-center gap-1 text-xs md:text-sm text-slate-500">
                            <Clock size={14} className="md:size-4 flex-shrink-0" />
                            <span>{task.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SECTION - ASSIGNMENT SUMMARY */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="rounded-lg md:rounded-xl border border-slate-200 bg-[white] p-0 md:p-0 lg:sticky lg:top-0">
              {/* HEADER WITH BACKGROUND BOX */}
              <div className="mb-0 md:mb-0 pb-4 md:pb-6 px-4 md:px-6 pt-4 md:pt-6 bg-[#EEF4FF] rounded-t-lg border-b border-slate-200">
                <h3 className="mb-1 md:mb-2 text-xl md:text-2xl font-bold text-slate-900">
                  Assignment Summary
                </h3>
                <p className="text-xs md:text-sm text-slate-600">
                  Review recipients and final deadlines
                </p>
              </div>

              {/* REST OF CONTENT */}
              <div className="p-4 md:p-6">
                {/* SEND TO SECTION */}
                <div className="mb-4 md:mb-6">
                  <h4 className="mb-2 md:mb-3 text-xs font-bold uppercase tracking-wide text-slate-900">
                    Send To
                  </h4>

                  {/* GROUP CARDS */}
                  <div className="space-y-2 md:space-y-3">
                    {/* NSHM Group */}
                    <div className=" w-fit flex items-center gap-2 md:gap-3 rounded-xl border border-slate-200 bg-[#EEF4FF] pl-3 pr-3 py-2 cursor-pointer hover:bg-slate-100 transition-colors">
                      
                       
                      
                      <div className="flex items-center gap-2 min-w-0  ">
                        <div className="flex -space-x-2 flex-shrink-0">
                          <div className="h-5 w-5 md:h-6 md:w-6 rounded-full bg-indigo-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            +5
                          </div>
                          <div className="h-5 w-5 md:h-6 md:w-6 rounded-full bg-indigo-400 border-2 border-white flex-shrink-0"></div>
                        </div>
                        <span className="text-xs md:text-sm  text-slate-900 truncate">
                          NSHM{" "} <span className="text-slate-900 font-bold">Bca group</span>
                        </span>
                      </div>
                    </div>

                    {/* B.CROY Group */}
                    <div className="w-fit flex items-center gap-2 md:gap-3 rounded-xl border border-slate-200 bg-[#EEF4FF]  pl-3 pr-3 py-2 cursor-pointer hover:bg-slate-100 transition-colors">
                      
                      
                      
                      <div className="flex items-center gap-2 min-w-0 ">
                        <div className="flex -space-x-2 flex-shrink-0">
                          <div className="h-5 w-5 md:h-6 md:w-6 rounded-full bg-indigo-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            +3
                          </div>
                          <div className="h-5 w-5 md:h-6 md:w-6 rounded-full bg-indigo-400 border-2 border-white flex-shrink-0"></div>
                        </div>
                        <span className="text-xs md:text-sm  text-slate-900 truncate">
                          B.CROY <span className="text-slate-900 font-bold">B-Tech group</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 md:mt-4 text-xs text-slate-600">
                    Total: 40 students will receive these tasks.
                  </p>
                </div>

                

                {/* DUE DATE SECTION */}
                <div className="mb-4 md:mb-6">
                  <h4 className="mb-2 md:mb-3 text-xs font-bold uppercase tracking-wide text-slate-900">
                    Due Date
                  </h4>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-[#F8F9FF] px-3 md:px-4 py-2 md:py-3">
                    <span className="text-lg md:text-xl flex-shrink-0">📅</span>
                    <span className="text-xs md:text-sm font-semibold text-slate-900 break-words">
                      Friday, Oct 27, 2026 - 5:00 PM
                    </span>
                  </div>
                </div>

     

                {/* GENERAL INSTRUCTIONS */}
                <div className="mb-4 md:mb-6">
                  <h4 className="mb-2 md:mb-3 text-xs font-bold uppercase tracking-wide text-slate-900">
                    General Instructions
                  </h4>
                  <textarea
                    placeholder="Add a personal note for your students regarding these tasks..."
                    className="w-full rounded-lg border border-slate-300 bg-[#F8F9FF] px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 resize-none"
                    rows={3}
                  />
                </div>

               

                {/* BUTTONS */}
                <div className="space-y-2 md:space-y-3">
                  <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 md:px-6 py-4 md:py-4 font-semibold text-white text-xs md:text-base transition-all hover:bg-indigo-700 active:scale-95">
                    <span className="hidden sm:inline">Send Tasks to 40 Students</span>
                    <span className="sm:hidden">Send Tasks</span>
                    <ArrowRight size={16} className="md:size-5" />
                  </button>

                  <button className="w-full rounded-lg border-2 border-indigo-600 px-4 md:px-6 py-4 md:py-4 font-semibold text-indigo-600 text-xs md:text-base transition-all hover:bg-indigo-50 active:scale-95">
                    Back to Student Selection
                  </button>
                </div>

                {/* AI INSIGHT */}
                <div className="mt-4 md:mt-6 rounded-lg border border-indigo-200 bg-indigo-50 p-3 md:p-4">
                  <div className="flex items-start gap-2 md:gap-3">
                    <span className="text-lg md:text-xl flex-shrink-0">✨</span>
                    <div className="min-w-0">
                      <h5 className="mb-1 font-semibold text-indigo-900 text-sm md:text-base">
                        AI Insight
                      </h5>
                      <p className="text-xs text-indigo-800 leading-relaxed">
                        These tasks are optimized for intermediate speakers. Consider adding one "Written" task
                        for the Sales team to balance their workload.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
