import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  BookOpen,
  BarChart2,
  HelpCircle,
  LogOut,
  Star,
} from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState<any>({});
  const [students, setStudents] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    setStats({
      students: 38,
      ready: 24,
      review: 6,
      rating: 4.8,
    });

    setStudents([
      {
        name: "Rahul Kumar",
        institute: "NSHM DURGAPUR",
        progress: 92,
        status: "READY",
        avatar: "https://i.pravatar.cc/100?img=1",
      },
      {
        name: "Priya Singh",
        institute: "NSHM DURGAPUR",
        progress: 75,
        status: "NEEDS WORK",
        avatar: "https://i.pravatar.cc/100?img=2",
      },
      {
        name: "Amit Patel",
        institute: "BC ROY",
        progress: 42,
        status: "AT RISK",
        avatar: "https://i.pravatar.cc/100?img=3",
      },
      {
        name: "Sneha Reddy",
        institute: "KIIT",
        progress: 88,
        status: "READY",
        avatar: "https://i.pravatar.cc/100?img=4",
      },
    ]);

    setActivities([
      { text: "Rahul completed mock interview", time: "10 min ago", color: "bg-blue-500" },
      { text: "Priya uploaded case study", time: "45 min ago", color: "bg-green-500" },
      { text: "3 students missed deadline", time: "2 hours ago", color: "bg-red-500" },
    ]);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#f6f4ff]">

      {/* SIDEBAR */}
      <div className="w-[250px] bg-white px-6 py-6 flex flex-col justify-between border-r">

        {/* TOP */}
        <div>
          {/* LOGO */}
          <div className="mb-6 flex items-center gap-2">
            <img src="/logo.png" className="w-8 h-8" />
            <div>
              <h1 className="text-lg font-bold text-indigo-600">Braviq</h1>
              <p className="text-xs text-gray-400">Trainer Portal</p>
            </div>
          </div>

          {/* NAV */}
          <div className="space-y-2">
            <NavItem icon={<LayoutDashboard size={18} />} active text="Dashboard" />
            <NavItem icon={<ClipboardList size={18} />} text="Tasks" />
            <NavItem icon={<Users size={18} />} text="Student List" />
            <NavItem icon={<BookOpen size={18} />} text="Curriculum" />
            <NavItem icon={<BarChart2 size={18} />} text="Performance" />
          </div>
        </div>

        {/* BOTTOM */}
        <div className="space-y-4">

          {/* USER */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold">
              AK
            </div>

            <div>
              <p className="text-sm font-medium">Arjun</p>
              <p className="text-xs text-gray-400">HR Interview Specialist</p>

              <div className="flex items-center gap-1 text-xs text-yellow-500 mt-1">
                <Star size={14} fill="currentColor" />
                4.8
              </div>
            </div>
          </div>

          {/* HELP */}
          <div className="flex items-center gap-2 text-gray-500 text-sm cursor-pointer hover:text-indigo-600">
            <HelpCircle size={16} />
            Help Center
          </div>

          {/* LOGOUT */}
          <div className="flex items-center gap-2 text-gray-500 text-sm cursor-pointer hover:text-red-500">
            <LogOut size={16} />
            Logout
          </div>

        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">Good morning, Arjun</h2>
            <p className="text-sm text-gray-500">
              You have 3 pending task assignments today
            </p>
          </div>

          <button className="bg-indigo-500 text-white px-5 py-2 rounded-lg shadow">
            Assign New Tasks
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-4 mt-6">
          <Stat title="Total Students" value={stats.students} color="border-indigo-500" />
          <Stat title="Interview Ready" value={stats.ready} color="border-green-400" />
          <Stat title="Pending Review" value={stats.review} color="border-purple-500" />
          <Stat title="Avg. Rating" value={stats.rating} color="border-orange-400" />
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-3 gap-6 mt-8">

          {/* STUDENTS */}
          <div className="col-span-2 bg-white rounded-xl p-5 shadow-sm">
            <div className="flex justify-between mb-4">
              <h3 className="font-semibold text-gray-700">
                STUDENT READINESS OVERVIEW
              </h3>
              <span className="text-indigo-500 text-sm cursor-pointer">
                View All
              </span>
            </div>

            {students.map((s, i) => (
              <div key={i} className="mb-6">

                <div className="flex justify-between items-center">

                  {/* LEFT */}
                  <div className="flex items-center gap-3">
                    <img
                      src={s.avatar}
                      className="w-10 h-10 rounded-full"
                    />

                    <div>
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-gray-400">{s.institute}</p>
                    </div>
                  </div>

                  {/* STATUS */}
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${
                      s.status === "READY"
                        ? "bg-green-100 text-green-600"
                        : s.status === "AT RISK"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {s.status}
                  </span>
                </div>

                {/* PROGRESS */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{s.progress}%</span>
                  </div>

                  <div className="w-full bg-gray-200 h-2 rounded-full">
                    <div
                      className={`h-2 rounded-full ${
                        s.status === "AT RISK"
                          ? "bg-red-400"
                          : s.status === "READY"
                          ? "bg-green-400"
                          : "bg-blue-400"
                      }`}
                      style={{ width: `${s.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ACTIVITY */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold mb-4">RECENT ACTIVITY</h3>

            {activities.map((a, i) => (
              <div key={i} className="flex gap-3 mb-4">
                <div className={`w-2 h-2 mt-2 rounded-full ${a.color}`} />
                <div>
                  <p className="text-sm">{a.text}</p>
                  <p className="text-xs text-gray-400">{a.time}</p>
                </div>
              </div>
            ))}

            <p className="text-indigo-500 text-sm mt-4 cursor-pointer">
              View Full Log
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, text, active = false }: any) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer ${
        active
          ? "bg-indigo-100 text-indigo-600 font-medium"
          : "text-gray-500 hover:bg-gray-100"
      }`}
    >
      {icon}
      {text}
    </div>
  );
}

function Stat({ title, value, color }: any) {
  return (
    <div className={`bg-white p-4 rounded-xl border-b-4 ${color} shadow-sm`}>
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-xl font-semibold mt-1">{value}</h2>
    </div>
  );
}