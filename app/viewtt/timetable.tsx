"use client";

import { periodTimes, useTimetable } from "./useTimetable";

interface Props { student: string; omid: string }

export default function Timetable({ student, omid }: Props) {
  const { timetable, isLoading, isError, selectedDay, setSelectedDay, days } = useTimetable(student, omid);
  return (
    <section className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap gap-2" aria-label="Válassz napot">
        {days.map((day) => <button key={day} onClick={() => setSelectedDay(day)} aria-pressed={selectedDay === day}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${selectedDay === day ? "bg-selfprimary-600 text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>
          {day}
        </button>)}
      </div>
      {isLoading && <div className="flex h-36 items-center justify-center text-slate-500">Órarend betöltése…</div>}
      {isError && <div role="alert" className="rounded-xl bg-red-50 p-4 text-red-700">{isError.message}</div>}
      {timetable && (() => {
        const lessons = Object.entries(timetable[selectedDay] || {}).filter(([, lesson]) => lesson.code !== "-");
        return lessons.length ? <div className="divide-y divide-slate-100">
          {lessons.map(([period, lesson]) => <div key={period} className="flex items-center gap-4 py-3">
            <div className="w-24 shrink-0 text-xs font-medium text-slate-500"><div>{Number(period) + 1}. óra</div><div>{periodTimes[Number(period)]}</div></div>
            <div className="min-w-0 flex-1"><div className="font-semibold text-slate-900">{lesson.subject_name}</div><div className="text-sm text-slate-500">{lesson.teacher}</div></div>
            {lesson.room && <span className="text-sm text-slate-500">{lesson.room}</span>}
          </div>)}
        </div> : <div className="rounded-xl bg-amber-50 p-4 text-amber-800">Nincs óra ezen a napon.</div>;
      })()}
      {!timetable && !isError && !isLoading && <div className="text-slate-500">Válassz egy személyt az órarend megjelenítéséhez.</div>}
    </section>
  );
}
