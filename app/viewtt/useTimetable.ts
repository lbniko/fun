"use client";

import { useState } from "react";
import useSWR from "swr";
import type { TimetableWeek } from "@/app/api/timetable/route";

export const days = ["H\u00e9tf\u0151", "Kedd", "Szerda", "Cs\u00fct\u00f6rt\u00f6k", "P\u00e9ntek"] as const;
export type DayType = (typeof days)[number];
export const periodTimes: Record<number, string> = {
  0: "7:15/7:30 - 8:00/8:15", 1: "8:15 - 9:00", 2: "9:15 - 10:00", 3: "10:15 - 11:00",
  4: "11:15 - 12:00", 5: "12:25 - 13:10", 6: "13:35 - 14:20", 7: "14:30 - 15:15",
};

const fetcher = async ([url, student, omid]: [string, string, string]): Promise<TimetableWeek> => {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ EJG_code: student, OM5: omid }),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.error || "Nem siker\u00fclt bet\u00f6lteni az \u00f3rarendet.");
  }
  return response.json();
};

export function useTimetable(student: string, omid: string) {
  const [selectedDay, setSelectedDay] = useState<DayType>(() => {
    const today = new Date().getDay();
    if (today === 0 || today === 6) return "H\u00e9tf\u0151";
    const now = new Date();
    return now.getHours() >= 15 && today < 5 ? days[today] : days[today - 1];
  });
  const { data, error, isLoading } = useSWR<TimetableWeek>(
    student && omid ? ["/api/timetable", student, omid] : null,
    fetcher,
    { revalidateOnFocus: false, revalidateOnReconnect: false, refreshInterval: 3600000, dedupingInterval: 300000 },
  );
  return { timetable: data || null, isLoading, isError: error as Error | undefined, selectedDay, setSelectedDay, days };
}
