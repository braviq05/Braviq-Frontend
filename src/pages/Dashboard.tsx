import { Users } from "lucide-react"
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";


const students = [
  {
    name: "Rahul Kumar",
    college: "NSHM DURGAPUR",
    percent: 92,
    status: "READY",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya Singh",
    college: "NSHM DURGAPUR",
    percent: 75,
    status: "NEEDS WORK",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Amit Patel",
    college: "BC ROY",
    percent: 42,
    status: "AT RISK",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Sneha Reddy",
    college: "NHIT",
    percent: 88,
    status: "READY",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Vikram Rao",
    college: "NSHM DURGAPUR",
    percent: 65,
    status: "NEEDS WORK",
    avatar: null,
    initials: "VR",
  },
];

const statusConfig: any = {
  READY: {
    label: "READY",
    icon: CheckCircle,
    className: "bg-green-100 text-green-700 border border-green-200",
    iconClass: "text-green-600",
    barClass: "bg-blue-600",
  },
  "NEEDS WORK": {
    label: "NEEDS WORK",
    icon: AlertTriangle,
    className: "bg-blue-100 text-blue-700 border border-blue-200",
    iconClass: "text-blue-500",
    barClass: "bg-blue-600",
  },
  "AT RISK": {
    label: "AT RISK",
    icon: XCircle,
    className: "bg-red-100 text-red-600 border border-red-200",
    iconClass: "text-red-500",
    barClass: "bg-red-500",
  },
};

const activities = [
  {
    id: 1,
    dot: "bg-blue-500",
    text: <><span className="font-semibold text-gray-900">Rahul Kumar</span> completed the HR Mock Interview round with a score of 8.5.</>,
    time: "10 minutes ago",
  },
  {
    id: 2,
    dot: "bg-green-500",
    text: <><span className="font-semibold text-gray-900">Priya Singh</span> uploaded the 'Conflict Management' case study for review.</>,
    time: "45 minutes ago",
  },
  {
    id: 3,
    dot: "bg-red-500",
    text: <><span className="font-semibold text-gray-900">3 students</span> missed the deadline for 'Self Introduction Video' task.</>,
    time: "2 hours ago",
  },
  {
    id: 4,
    dot: "bg-yellow-400",
    text: <>New batch <span className="font-semibold text-gray-900">RCIT-2026</span> has been assigned to your trainer profile.</>,
    time: "4 hours ago",
  },
  {
    id: 5,
    dot: "bg-blue-400",
    text: <><span className="font-semibold text-gray-900">Sneha Patel</span> gave you a 5-star rating for the 'Resume Workshop'.</>,
    time: "Yesterday",
  },
];

function Dashboard() {
  return (
    <section className="w-full">
      <div className=" mb-[38px] flex items-center justify-between">
        <p><h1 className="font-medium text-[21px]">Good Morning, Arjun</h1><h2 className="text-[14px] font-medium text-gray-500">Next class start at 2:00pm, <span className="text-red-400">30:23 min left</span> </h2></p>

        <div>
          <button className="bg-linear-to-r from-[#5C45F9] to-[#8454D6] h-[46px] w-[158px] rounded-[8px] text-white font-semibold text-[15px] cursor-pointer">Assign New Task</button>
        </div>
      </div>

      <div className="w-full flex gap-[24px] mb-[38px]">
        <div className="h-25.25 bg-white/20 w-58  overflow-hidden flex rounded-xl border-b-4 border-blue-500 shadow-md ">
          <div className="h-full w-[40%] flex items-center justify-center">
            <div className="h-12 w-12 rounded-xl bg-blue-200 flex items-center justify-center"><Users width={20} height={20} /></div>
          </div>
          <div className="h-full w-[60%] flex  justify-center flex-col gap-">
            <p className="font-semibold text-gray-500">Total Student</p>
            <p className="text-[24px] font-bold">38</p>
          </div>
        </div>

        <div className="h-25.25 bg-white/20 w-58  overflow-hidden flex rounded-xl border-b-4 border-green-500 shadow-md ">
          <div className="h-full w-[40%] flex items-center justify-center">
            <div className="h-12 w-12 rounded-xl bg-green-200 flex items-center justify-center"><Users width={20} height={20} /></div>
          </div>
          <div className="h-full w-[60%] flex  justify-center flex-col gap-">
            <p className="font-semibold text-gray-500">Total Student</p>
            <p className="text-[24px] font-bold">38</p>
          </div>
        </div>

        <div className="h-25.25 bg-white/20 w-58  overflow-hidden flex rounded-xl border-b-4 border-pink-500 shadow-md ">
          <div className="h-full w-[40%] flex items-center justify-center">
            <div className="h-12 w-12 rounded-xl bg-pink-200 flex items-center justify-center"><Users width={20} height={20} /></div>
          </div>
          <div className="h-full w-[60%] flex  justify-center flex-col gap-">
            <p className="font-semibold text-gray-500">Total Student</p>
            <p className="text-[24px] font-bold">38</p>
          </div>
        </div>

        <div className="h-25.25 bg-white/20 w-58  overflow-hidden flex rounded-xl border-b-4 border-orange-500 shadow-md ">
          <div className="h-full w-[40%] flex items-center justify-center">
            <div className="h-12 w-12 rounded-xl bg-orange-200 flex items-center justify-center"><Users width={20} height={20} /></div>
          </div>
          <div className="h-full w-[60%] flex  justify-center flex-col gap-">
            <p className="font-semibold text-gray-500">Total Student</p>
            <p className="text-[24px] font-bold">38</p>
          </div>
        </div>

        <div className="h-25.25 bg-white/20 w-58  overflow-hidden flex rounded-xl border-b-4 border-purple-500 shadow-md ">
          <div className="h-full w-[40%] flex items-center justify-center">
            <div className="h-12 w-12 rounded-xl bg-purple-200 flex items-center justify-center"><Users width={20} height={20} /></div>
          </div>
          <div className="h-full w-[60%] flex  justify-center flex-col gap-">
            <p className="font-semibold text-gray-500">Total Student</p>
            <p className="text-[24px] font-bold">38</p>
          </div>
        </div>

      </div>


      <div className="w-full flex gap-3">

        <div className="rounded-2xl p-5 w-[60%] shadow-md border border-gray-300">

          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold tracking-widest text-indigo-950 uppercase">
              Student Readiness Overview
            </span>
            <span className="text-xs font-bold text-blue-600 cursor-pointer hover:underline">
              View All
            </span>
          </div>

          {/* Divider */}
          <div className="h-px bg-indigo-200 mb-1" />

          {/* Rows */}
          {students.map((s, i) => {
            const cfg = statusConfig[s.status];
            const Icon = cfg.icon;

            return (
              <div key={i}>
                <div className="flex items-center gap-3 py-3">

                  {/* Avatar */}
                  {s.avatar ? (
                    <img
                      src={s.avatar}
                      alt={s.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-indigo-200 flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-indigo-600">
                        {s.initials}
                      </span>
                    </div>
                  )}

                  {/* Name + College */}
                  <div className="w-[40%] min-w-0">
                    <p className="text-sm font-semibold text-indigo-950 truncate">
                      {s.name}
                    </p>
                    <p className="text-[11px] font-medium text-indigo-400 tracking-wide mt-0.5">
                      {s.college}
                    </p>
                  </div>

                  {/* Progress bar */}
                  <div className="w-[30%] shrink-0">
                    <p className="text-xs font-semibold text-indigo-700 mb-1">
                      {s.percent}%
                    </p>
                    <div className="h-1.5 rounded-full bg-indigo-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${cfg.barClass}`}
                        style={{ width: `${s.percent}%` }}
                      />
                    </div>
                  </div>

                  {/* Status badge */}
                  <div className="w-[30%] flex justify-end">
                    <div
                      className={`shrink-0 w-fit flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${cfg.className}`}
                    >
                      <Icon size={11} className={cfg.iconClass} />
                      {cfg.label}
                    </div>
                  </div>
                </div>

                {/* Row divider — skip after last */}
                {i < students.length - 1 && (
                  <div className="h-px bg-indigo-100" />
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-5 w-[40%] shadow-md h-full border border-gray-200 flex flex-col">

          {/* Header */}
          <h2 className="text-xs font-bold tracking-widest text-gray-900 uppercase mb-4">
            Recent Activity
          </h2>

          {/* List */}
          <div className="flex flex-col gap-5 flex-1">
            {activities.map((item) => (
              <div key={item.id} className="flex gap-3 items-start">
                <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${item.dot}`} />
                <div>
                  <p className="text-sm text-gray-700 leading-snug">{item.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-6 text-center border-t border-gray-100 pt-4">
            <span className="text-sm font-bold text-blue-600 cursor-pointer hover:underline">
              View Full Log
            </span>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Dashboard