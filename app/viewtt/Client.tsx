"use client";

import { useState, type FormEvent } from "react";
import Timetable from "./timetable";

const people = [
  { id: "me", name: "Én", om5: "06948", ejg: "2025C23EJG948" },
  { id: "viktor", name: "Viktor", om5: "05414", ejg: "2025F33EJG414" },
  { id: "geri", name: "Geri", om5: "01793", ejg: "2025N09EJG793" },
  { id: "992", name: "EJG 992", om5: "26992", ejg: "2023B30EJG992" },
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
      setCustomError("Adj meg egy 5 számjegyű OM5 és egy érvényes EJG kódot.");
      return;
    }
    setCustomError("");
    setSelected({ id: "custom", name: "Egyéni órarend", om5: cleanOm5, ejg: cleanEjg });
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6 sm:px-8">
        <section className="min-h-[42vh] border-b border-slate-200 pb-6" aria-labelledby="people-heading">
          <h1 id="people-heading" className="mb-4 text-2xl font-bold">Órarendek</h1>
          <div className="grid gap-3 sm:grid-cols-2">
            {people.map((person) => <button key={person.id} onClick={() => { setSelected(person); setCustomError(""); }} aria-pressed={selected?.id === person.id}
              className={`rounded-xl border p-4 text-left transition-colors ${selected?.id === person.id ? "border-selfprimary-600 bg-selfprimary-50 ring-2 ring-selfprimary-200" : "border-slate-200 bg-white hover:border-selfprimary-400"}`}>
              <span className="block font-semibold">{person.name}</span>
              <span className="mt-2 block text-xs text-slate-600">EJG: <span className="font-mono">{person.ejg}</span></span>
              <span className="block text-xs text-slate-600">OM5: <span className="font-mono">{person.om5}</span></span>
            </button>)}
            <form onSubmit={submitCustom} className={`rounded-xl border p-4 ${selected?.id === "custom" ? "border-selfprimary-600 bg-selfprimary-50 ring-2 ring-selfprimary-200" : "border-slate-200 bg-white"}`}>
              <div className="mb-2 font-semibold">Custom</div>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="text-xs text-slate-600">EJG kód<input value={ejg} onChange={(e) => setEjg(e.target.value)} placeholder="2025C23EJG948" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" /></label>
                <label className="text-xs text-slate-600">OM5 kód<input value={om5} onChange={(e) => setOm5(e.target.value)} placeholder="06948" inputMode="numeric" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" /></label>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span role="alert" className="text-xs text-red-700">{customError}</span>
                <button type="submit" className="rounded-lg bg-selfprimary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-selfprimary-700">Lekérés</button>
              </div>
            </form>
          </div>
        </section>
        <section className="flex flex-1 flex-col items-center pt-6" aria-label="Kiválasztott órarend">
          {selected && <div className="mb-3 w-full max-w-4xl"><h2 className="text-xl font-bold">{selected.name}</h2><p className="text-sm text-slate-500">EJG: {selected.ejg} · OM5: {selected.om5}</p></div>}
          <Timetable key={`${selected?.ejg ?? "empty"}-${selected?.om5 ?? ""}`} student={selected?.ejg ?? ""} omid={selected?.om5 ?? ""} />
        </section>
      </div>
    </main>
  );
}
