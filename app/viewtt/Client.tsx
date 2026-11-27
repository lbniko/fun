"use client";

import { useState, type FormEvent } from "react";
import Timetable from "./timetable";

const people = [
  { id: "me", name: "\u00c9n", om5: "06948", ejg: "2025C23EJG948" },
  { id: "viktor", name: "Viktor", om5: "05414", ejg: "2025F33EJG414" },
  { id: "geri", name: "Geri", om5: "01793", ejg: "2025N09EJG793" },
  { id: "992", name: "Miki", om5: "26992", ejg: "2023B30EJG992" },
  { id: "goz", name: "Barni", om5: "98502", ejg: "2021B09EJG502" },
  { id: "abel", name: "Ábel", om5: "85466", ejg: "2022N21EJG466" },
  { id: "nimrod", name: "Nimród", om5: "04462", ejg: "2023C25EJG462" },
];

export default function Client() {
  const [selected, setSelected] = useState<(typeof people)[number] | { id: "custom"; name: string; om5: string; ejg: string } | null>(null);
  const [om5, setOm5] = useState("");
  const [ejg, setEjg] = useState("");
  const [customError, setCustomError] = useState("");

  function submitCustom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanOm5 = om5.trim();
    const cleanEjg = ejg.trim();
    if (!/^\d{5}$/.test(cleanOm5) || !/^[A-Za-z0-9]{8,24}$/.test(cleanEjg)) {
      setCustomError("Enter a five digit OM5 code and a valid EJG code.");
      return;
    }
    setCustomError("");
    setSelected({ id: "custom", name: "Custom timetable", om5: cleanOm5, ejg: cleanEjg });
  }

  return (
    <main className="h-dvh overflow-hidden bg-slate-950 text-slate-100">
      <div className="mx-auto flex h-full max-w-5xl flex-col px-4 pt-5 sm:px-8">
        <section className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-5" aria-labelledby="people-heading">
          <h1 id="people-heading" className="mb-4 text-2xl font-bold">Órarendek</h1>
          <div className="grid gap-3 sm:grid-cols-2">
            {people.map((person) => <button key={person.id} onClick={() => { setSelected(person); setCustomError(""); }} aria-pressed={selected?.id === person.id}
              className={`rounded-xl border p-4 text-left transition-colors ${selected?.id === person.id ? "border-red-500 bg-slate-800 ring-2 ring-red-500/30" : "border-slate-700 bg-slate-900 hover:border-slate-500"}`}>
              <span className="block font-semibold">{person.name}</span>
              <span className="mt-2 block text-xs text-slate-400">EJG: <span className="font-mono text-slate-300">{person.ejg}</span></span>
              <span className="block text-xs text-slate-400">OM5: <span className="font-mono text-slate-300">{person.om5}</span></span>
            </button>)}
            <form onSubmit={submitCustom} className={`rounded-xl border p-4 ${selected?.id === "custom" ? "border-red-500 bg-slate-800 ring-2 ring-red-500/30" : "border-slate-700 bg-slate-900"}`}>
              <div className="mb-2 font-semibold">Custom</div>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="text-xs text-slate-400">EJG code<input value={ejg} onChange={(e) => setEjg(e.target.value)} placeholder="2025C23EJG948" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100 placeholder:text-slate-600" /></label>
                <label className="text-xs text-slate-400">OM5 code<input value={om5} onChange={(e) => setOm5(e.target.value)} placeholder="06948" inputMode="numeric" className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100 placeholder:text-slate-600" /></label>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span role="alert" className="text-xs text-red-700">{customError}</span>
                <button type="submit" className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600">Load timetable</button>
              </div>
            </form>
          </div>
        </section>
        <section className="flex h-[42dvh] min-h-60 max-h-96 shrink-0 flex-col items-center border-t border-slate-800 bg-slate-950 pb-3 pt-3" aria-label="Kiválasztott órarend">
          {selected && <div className="mb-2 w-full max-w-4xl shrink-0"><h2 className="text-lg font-bold">{selected.name}</h2><p className="text-xs text-slate-400">EJG: {selected.ejg} · OM5: {selected.om5}</p></div>}
          <Timetable key={`${selected?.ejg ?? "empty"}-${selected?.om5 ?? ""}`} student={selected?.ejg ?? ""} omid={selected?.om5 ?? ""} />
        </section>
      </div>
    </main>
  );
}
