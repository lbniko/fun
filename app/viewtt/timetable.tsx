"use client";

import { periodTimes, useTimetable } from "./useTimetable";

interface Props { student: string; omid: string }

export default function Timetable({ student, omid }: Props) {
  const { timetable, isLoading, isError, selectedDay, setSelectedDay, days } = useTimetable(student, omid);
  return (
    <section className="flex min-h-0 w-full max-w-4xl flex-1 flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-3 text-slate-100 shadow-xl sm:p-4">
      <div className="mb-3 flex shrink-0 flex-wrap gap-2" aria-label="Select a day">
        {days.map((day, index) => <button key={day} onClick={() => setSelectedDay(day)} aria-pressed={selectedDay === day}
          className={`min-w-12 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${selectedDay === day ? "bg-red-700 text-white shadow ring-2 ring-red-400/40" : "border border-slate-600 bg-slate-800 text-slate-300 hover:bg-slate-700"}`}>
          {["H", "K", "Sz", "Cs", "P"][index]}
        </button>)}
      </div>
      {isLoading && <div className="flex min-h-0 flex-1 items-center justify-center text-slate-400">Loading timetable...</div>}
      {isError && <div role="alert" className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-red-900 bg-red-950/70 p-4 text-red-200">{isError.message}</div>}
      {timetable && (() => {
        const lessons = Object.entries(timetable[selectedDay] || {}).filter(([, lesson]) => lesson.code !== "-");
        return lessons.length ? <div className="min-h-0 flex-1 divide-y divide-slate-700 overflow-y-auto overscroll-contain">
          {lessons.map(([period, lesson]) => <div key={period} className="flex items-center gap-4 py-3">
            <div className="w-24 shrink-0 text-xs font-medium text-slate-400"><div>{Number(period)}. óra</div><div>{periodTimes[Number(period)]}</div></div>
            <div className="min-w-0 flex-1"><div className="font-semibold text-slate-100">{lesson.subject_name}</div><div className="text-sm text-slate-400">{lesson.teacher}</div></div>
            {lesson.room && <span className="text-sm text-slate-400">{lesson.room}</span>}
          </div>)}
        </div> : <div className="flex min-h-0 flex-1 items-center rounded-xl border border-amber-900 bg-amber-950/60 p-4 text-amber-200">No lessons scheduled for this day.</div>;
      })()}
      {!timetable && !isError && !isLoading && <div className="flex min-h-0 flex-1 items-center text-slate-400">Select a person to view their timetable.</div>}
    </section>
  );
}
