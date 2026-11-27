import { NextRequest } from "next/server";
import { load } from "cheerio";

export const days = ["H\u00e9tf\u0151", "Kedd", "Szerda", "Cs\u00fct\u00f6rt\u00f6k", "P\u00e9ntek"] as const;
export type TimetableDayName = (typeof days)[number];

export interface TimetableLesson {
  code: string;
  teacher: string;
  slot: string;
  subject_code: string;
  subject_name: string;
  room?: string;
}

export type TimetableDay = Record<number, TimetableLesson>;
export type TimetableWeek = Record<TimetableDayName, TimetableDay>;

const subjectNames: Record<string, string> = {
  mat: "Matematika", tes: "Testnevel\u00e9s", bio: "Biol\u00f3gia", foc: "F\u00f6ldrajz",
  an: "Angol nyelv", nyt: "Nyelvtan", ne: "N\u00e9met nyelv", or: "Orosz nyelv",
  fiz: "Fizika", ofn: "Oszt\u00e1lyf\u0151n\u00f6ki", ird: "Irodalom", zen: "\u00c9nek-zene",
  dig: "Digit\u00e1lis kult\u00fara", kem: "K\u00e9mia", tor: "T\u00f6rt\u00e9nelem", rvk: "Rajz-vizu\u00e1lis kult\u00fara",
  api: "\u00c1llampolg\u00e1ri ismeretek",
};

export async function POST(request: NextRequest) {
  let credentials: { OM5?: unknown; EJG_code?: unknown };
  try {
    credentials = await request.json();
  } catch {
    return Response.json({ error: "Expected JSON with OM5 and EJG_code" }, { status: 400 });
  }

  const OM5 = typeof credentials.OM5 === "string" ? credentials.OM5.trim() : "";
  const EJG_code = typeof credentials.EJG_code === "string" ? credentials.EJG_code.trim() : "";
  if (!/^\d{5}$/.test(OM5) || !/^[A-Za-z0-9]{8,24}$/.test(EJG_code)) {
    return Response.json({ error: "Provide a valid five digit OM5 and EJG code" }, { status: 400 });
  }

  try {
    const response = await fetch("https://suli.ejg.hu/intranet/szulkuk/szulkuk.php", {
      method: "POST",
      headers: {
        accept: "text/html,application/xhtml+xml",
        "content-type": "application/x-www-form-urlencoded",
        Referer: "https://suli.ejg.hu/intranet/szulkuk/menu.php",
      },
      body: `EMAIL=0&DIAKKOD=${encodeURIComponent(EJG_code)}&OMKOD=${encodeURIComponent(OM5)}&orarend=V%E1laszt`,
      cache: "no-store",
    });
    if (!response.ok) return Response.json({ error: "Timetable service is unavailable" }, { status: 502 });

    const html = new TextDecoder("windows-1250").decode(await response.arrayBuffer());
    const $ = load(html);
    const periodRows = Array.from({ length: 8 }, (_, period) =>
      $("tr").filter((_, row) => {
        const cells = $(row).find("td");
        return cells.length >= 6 && cells.first().text().trim() === `${period}.`;
      }).first(),
    );
    if (!periodRows.some((row) => row.length > 0)) {
      return Response.json({ error: "Timetable not found for these codes" }, { status: 404 });
    }

    const timetable = Object.fromEntries(days.map((day) => [day, {}])) as TimetableWeek;
    for (let period = 0; period <= 7; period++) {
      const codeRow = periodRows[period];
      const teacherRow = codeRow.next();
      days.forEach((day, index) => {
        const code = codeRow.find("td").eq(index + 1).text().trim() || "-";
        const teacher = teacherRow.find("td").eq(index).text().trim() || "-";
        const match = /\d+([a-z]+)[a-z0-9]+/i.exec(code);
        const subject_code = match ? match[1].split("x")[0].toLowerCase() : "-";
        timetable[day][period] = {
          slot: `${day[0].toLowerCase()}${period}`,
          code,
          teacher,
          subject_code,
          subject_name: subjectNames[subject_code] || subject_code,
        };
      });
    }
    return Response.json(timetable);
  } catch (error) {
    console.error("Error fetching timetable:", error);
    return Response.json({ error: "Failed to fetch timetable" }, { status: 502 });
  }
}
