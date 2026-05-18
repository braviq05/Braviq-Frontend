import { Outlet, useNavigate,useLocation } from "react-router-dom";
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

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive =(path:string)=>location.pathname===path;

  return (
    <div className="relative flex h-screen overflow-hidden bg-linear-to-r from-indigo-100 via-indigo-50 to-white text-slate-900">
      <div className="z-0 pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-[24vw] -left-[22vw] h-[70vw] w-[70vw] rounded-full bg-indigo-50 opacity-60 blur-3xl" />
      </div>

      {/* SIDEBAR */}
      <div className="z-10 w-[250px] bg-white px-6 py-6 flex flex-col justify-between border-r border-slate-200">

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

            <NavItem
              icon={<LayoutDashboard size={18} />}
              text="Dashboard"
              active={isActive("/dashboard")}
              onClick={() => navigate("/dashboard")}
            />

            <NavItem
              icon={<ClipboardList size={18} />}
              text="Tasks"
              active={isActive("/assign-task")}
              onClick={() => navigate("/assign-task")
                
              }
            />

            <NavItem icon={<Users size={18} />} text="Student List" />
            <NavItem icon={<BookOpen size={18} />} text="Curriculum" />
            <NavItem icon={<BarChart2 size={18} />} text="Performance" />

          </div>
        </div>

        {/* BOTTOM */}
        <div className="space-y-4">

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

          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <HelpCircle size={16} />
            Help Center
          </div>

          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <LogOut size={16} />
            Logout
          </div>

        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="z-10 flex-1 p-8 flex flex-col min-h-0">
        <div className="flex-1 min-h-0 overflow-y-auto">
          <Outlet />
        </div>
      </div>

    </div>
  );
}

/* NAV ITEM */
function NavItem({ icon, text, onClick, active }: any) {
  return (
    <div
      onClick={onClick}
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