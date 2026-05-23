import { Plus, Clock, CheckCircle2, Calendar, Send, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function ReviewTask() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parent scroll and background correction logic
  useEffect(() => {
    if (!containerRef.current) return;

    // Dynamically access MainLayout wrappers relative to where ReviewTask mounts
    const parent = containerRef.current.parentElement as HTMLElement;
    const grandparent = parent?.parentElement as HTMLElement;

    // Hide any background blur decorators from MainLayout to keep color solid
    const blurDecorator = document.querySelector(".z-0.pointer-events-none") as HTMLElement;

    if (parent) {
      parent.style.overflow = "hidden";
      parent.style.backgroundColor = "#F8F9FF";
      parent.style.height = "100%";
    }
    if (grandparent) {
      grandparent.style.backgroundColor = "#F8F9FF";
    }
    if (blurDecorator) {
      blurDecorator.style.display = "none";
    }

    return () => {
      // Cleanup styles on unmount
      if (parent) {
        parent.style.overflow = "";
        parent.style.backgroundColor = "";
        parent.style.height = "";
      }
      if (grandparent) {
        grandparent.style.backgroundColor = "";
      }
      if (blurDecorator) {
        blurDecorator.style.display = "";
      }
    };
  }, []);

  // Demo tasks state (matches Figma and handles "+ Add Task" dynamically)
  const [tasks, setTasks] = useState([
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
  ]);

  // Dynamic group items (Sums to exactly 40 students)
  const [groups, setGroups] = useState([
    {
      id: "nshm",
      name: "NSHM",
      subName: "Bca group",
      count: 16,
      avatarChar: "N",
    },
    {
      id: "bcroy",
      name: "B.C ROY",
      subName: "B-Tech group",
      count: 24,
      avatarChar: "B",
    },
  ]);

  const [instructions, setInstructions] = useState("");

  // Calculate dynamic totals
  const totalStudents = groups.reduce((acc, g) => acc + g.count, 0);

  const getTypeColor = (type: string) => {
    if (type === "Speaking") return "bg-indigo-50 text-indigo-600 border border-indigo-100";
    if (type === "Written") return "bg-emerald-50 text-emerald-600 border border-emerald-100";
    return "bg-slate-50 text-slate-600 border border-slate-150";
  };

  // Helper to dynamically add tasks to test list scrolling
  const handleAddTask = () => {
    const newId = String(tasks.length + 1).padStart(2, "0");
    const taskTitles = [
      "Product Value Proposition Presentation",
      "Drafting Client Onboarding Instructions",
      "Executive Summary Review",
      "Q3 Performance Retrospective"
    ];
    const taskTypes = ["Speaking", "Written"];
    const taskDurations = ["20m", "15m", "30m", "12m"];
    const taskDescriptions = [
      "Deliver a clear articulation of how our cloud infrastructure platform scales for Enterprise workloads...",
      "Draft a step-by-step email instruction guide for onboarding new team members onto the central registry...",
      "Record a 3-minute synthesis highlighting key project blockers and recommendations for Q4 operations...",
      "Summarize the major achievements and lessons learned from the previous sprint cycles with your group..."
    ];

    const randomIndex = Math.floor(Math.random() * taskTitles.length);
    const newTask = {
      id: newId,
      title: taskTitles[randomIndex],
      type: taskTypes[Math.floor(Math.random() * taskTypes.length)],
      duration: taskDurations[randomIndex],
      description: taskDescriptions[randomIndex],
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div 
      ref={containerRef}
      className="w-full h-full flex flex-col min-h-0 bg-[#F8F9FF] select-none text-slate-900 antialiased"
    >
      {/* Inline styles for custom thin themed scrollbars */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E0E7FF;
          border-radius: 9999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #C7D2FE;
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #E0E7FF transparent;
        }
      `}</style>

      {/* HEADER SECTION - Blends with background color */}
      <div className="flex-shrink-0 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Breadcrumbs and Title */}
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[10px] md:text-xs font-bold tracking-widest text-slate-400">
            <span>DASHBOARD</span>
            <span>›</span>
            <span>ASSIGN TASKS</span>
            <span>›</span>
            <span className="font-extrabold text-indigo-600">REVIEW TASKS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Review & Finalize Tasks
          </h1>
        </div>

        {/* Top Right Stepper Buttons */}
        <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
          {/* Select Students Step pill */}
          <div className="flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-2 font-semibold text-teal-800 text-xs md:text-sm shadow-sm transition-all">
            <CheckCircle2 size={16} className="text-teal-600 flex-shrink-0" />
            <span>Select Students</span>
          </div>

          {/* Connected Stepper Line */}
          <div className="w-8 md:w-12 h-[2px] bg-slate-200" />

          {/* Review Tasks Step pill */}
          <div className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 font-semibold text-white text-xs md:text-sm shadow-sm shadow-indigo-150">
            <div className="flex items-center justify-center w-5 h-5 bg-white rounded-full text-indigo-600 text-xs font-bold flex-shrink-0">
              2
            </div>
            <span>Review Tasks</span>
          </div>
        </div>
      </div>

      {/* TWO COLUMN PANEL GRID - Independent scroll containers */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 pb-4">
        
        {/* LEFT COLUMN - Generated Tasks (Scrolls individually) */}
        <div className="lg:col-span-2 flex flex-col min-h-0 h-full">
          {/* Header Row */}
          <div className="flex-shrink-0 flex items-center justify-between mb-4">
            <h2 className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight">
              Generated Tasks{" "}
              <span className="text-indigo-600 font-extrabold">({tasks.length})</span>
            </h2>
            <button 
              onClick={handleAddTask}
              className="flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 font-bold text-sm transition-colors active:scale-95"
            >
              <Plus size={16} className="stroke-[2.5]" />
              <span>Add Task</span>
            </button>
          </div>

          {/* Cards List container */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 transition-all hover:shadow-md hover:border-slate-300"
              >
                <div className="flex items-start gap-4">
                  {/* Step ID tag */}
                  <div className="flex-shrink-0 h-11 w-11 flex items-center justify-center rounded-xl bg-indigo-50 font-extrabold text-indigo-600 text-sm md:text-base border border-indigo-100">
                    {task.id}
                  </div>

                  {/* Task Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h3 className="text-base md:text-[17px] font-semibold text-slate-900 tracking-tight break-words">
                        {task.title}
                      </h3>
                      
                     
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] md:text-xs font-bold ${getTypeColor(
                            task.type
                          )}`}
                        >
                          {task.type}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] md:text-xs text-slate-700 font-semibold">
                          <Clock size={13} className="flex-shrink-0" />
                          <span >{task.duration}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs md:text-sm text-slate-500 font-medium leading-relaxed">
                      {task.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN - Assignment Summary & AI Insight (Scrolls individually) */}
        <div className="lg:col-span-1 flex flex-col min-h-0 h-full overflow-y-auto pr-2 space-y-5 pb-6 custom-scrollbar">
          
          {/* Main Card Container */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex-shrink-0">
            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-100 bg-[#3525CD0D]">
              <h3 className="text-lg font-bold text-slate-900 leading-tight">
                Assignment Summary
              </h3>
              <p className="text-xs text-slate-600 mt-1 font-semibold">
                Review recipients and final deadlines
              </p>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Send To Groups Section */}
              <div>
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-800">
                  Send To
                </h4>

                {/* Overlapping Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {groups.map((group) => (
                    <div
                      key={group.id}
                      className="flex items-center gap-2 bg-[#EEF2FF] border border-indigo-100 pl-2.5 pr-4 py-1.5 rounded-full cursor-pointer hover:bg-indigo-100/50 transition-all w-fit"
                    >
                      <div className="flex -space-x-1.5 flex-shrink-0">
                        <div className="h-6 w-6 rounded-full bg-indigo-600 border-2 border-white flex items-center justify-center text-white text-[9px] font-extrabold z-10">
                          +{group.count}
                        </div>
                        <div className="h-6 w-6 rounded-full bg-slate-800 border-2 border-white z-0 flex items-center justify-center text-[9px] font-bold text-white uppercase">
                          {group.avatarChar}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-slate-800">
                        {group.name} <span className="font-extrabold text-slate-950">{group.subName}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-3.5 text-xs text-slate-700 font-medium">
                  Total: <span className="text-[#3525CD] font-bold">{totalStudents} students</span> will receive these tasks.
                </p>
              </div>

              {/* Due Date Section */}
              <div>
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  Due Date
                </h4>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/20 px-4 py-3.5">
                  <Calendar size={16} className="text-indigo-600 flex-shrink-0" />
                  <span className="text-xs md:text-sm font-bold text-slate-800">
                    Friday, Oct 27, 2026 - 5:00 PM
                  </span>
                </div>
              </div>

              {/* General Instructions Input */}
              <div>
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-800">
                  General Instructions
                </h4>
                <textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Add a personal note for your students regarding these tasks..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F8F9FF] px-4 py-3.5 text-xs md:text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all resize-none"
                  rows={4}
                />
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-4 font-bold text-white text-sm transition-all hover:bg-indigo-700 active:scale-[0.98] shadow-md shadow-indigo-150">
                  <span className="whitespace-nowrap">Send Tasks to {totalStudents} Students</span>
                  <Send size={15} className="stroke-[2.5]" />
                </button>

                <button className="w-full rounded-xl border-2 border-indigo-600 bg-white px-5 py-4 font-bold text-indigo-600 text-sm transition-all hover:bg-indigo-50 active:scale-[0.98]">
                  Back to Student Selection
                </button>
              </div>
            </div>
          </div>

          {/* Standalone AI Insight Card */}
          <div className="rounded-2xl border border-indigo-100 bg-[#EEF2FF] p-6 shadow-sm flex items-start gap-4 flex-shrink-0 scale-[1.03] -mt-3">            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-indigo-600 shadow-sm flex-shrink-0">
              <Sparkles size={16} fill="currentColor" className="text-indigo-500" />
            </div>
            <div className="min-w-0">
              <h5 className="font-bold text-indigo-950 text-sm leading-none mb-1.5">
                AI Insight
              </h5>
              <p className="text-[11px] md:text-xs text-slate-700 leading-relaxed font-semibold whitespace-pre-wrap">
                These tasks are optimized for intermediate speakers. Consider adding one "Written" task
                for the Sales team to balance their workload.
              </p>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
}