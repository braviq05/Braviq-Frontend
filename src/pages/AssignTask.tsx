import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function AssignTasks() {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [tasks, setTasks] = useState(5);

  const [groups, setGroups] = useState([
    { name: "NSHM Bca group", selected: true },
    { name: "B.C ROY B-Tech group", selected: true },
    { name: "MBA Analytics group", selected: false },
  ]);

  const toggleGroup = (index: number) => {
    const updated = [...groups];
    updated[index].selected = !updated[index].selected;
    setGroups(updated);
  };

  return (
    <div className="min-h-screen bg-[#f6f4ff] flex flex-col p-8">

      {/* BREADCRUMB */}
      <div className="text-xs text-gray-500 mb-6">
        DASHBOARD <span className="mx-1">›</span>
        <span className="text-indigo-600 font-medium">ASSIGN TASKS</span>
      </div>

      {/* STEPPER */}
      <div className="flex justify-center items-center gap-10 mb-10">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-10">
            <Step
              number={s}
              label={s === 1 ? "Topic" : s === 2 ? "Review" : "Confirm"}
              active={step === s}
              onClick={() => setStep(s)}
            />
            {s !== 3 && <div className="w-16 h-[2px] bg-gray-300" />}
          </div>
        ))}
      </div>

      {/* CARD */}
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm p-8">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
            <Sparkles className="text-indigo-600" size={18} />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Assign Tasks to Students
            </h2>
            <p className="text-sm text-gray-500">
              Define AI-generated assignment parameters
            </p>
          </div>
        </div>

        {/* TOPIC */}
        <p className="pb-2">Topic name</p>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g. Advanced Trigonometry Applications"
          className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {/* DIFFICULTY */}
        <p className="pb-2">Difficulty level</p>
        <div className="flex gap-3 mb-4">
          {["Easy", "Medium", "Hard"].map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-4 py-2 border rounded-lg transition ${
                difficulty === d
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "hover:bg-gray-50"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* TASK COUNT */}
        <p className="pb-2">Number of task</p>
        <div className="flex gap-3 mb-4">
          {[3, 5, 7, 10].map((n) => (
            <button
              key={n}
              onClick={() => setTasks(n)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition ${
                tasks === n
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "hover:bg-gray-50"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        {/* GROUPS */}
        <p className="pb-2">Assign to</p>
        <div className="flex flex-wrap gap-2 border p-2 rounded-lg mb-6">
          {groups.map((g, i) => (
            <button
              key={g.name}
              onClick={() => toggleGroup(i)}
              className={`px-3 py-1 rounded-full text-sm border transition ${
                g.selected
                  ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                  : "text-gray-500"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* BUTTON */}
        <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl hover:opacity-95 transition flex items-center justify-center gap-2">
          Generate Tasks with AI
          <span>→</span>
        </button>
      </div>
    </div>
  );
}

/* STEP COMPONENT */
function Step({ number, label, active, onClick }: any) {
  return (
    <div onClick={onClick} className="flex flex-col items-center cursor-pointer">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
          active ? "bg-indigo-600 text-white" : "bg-gray-200"
        }`}
      >
        {number}
      </div>
      <p className={`text-sm mt-1 ${active ? "text-indigo-600" : "text-gray-400"}`}>
        {label}
      </p>
    </div>
  );
}