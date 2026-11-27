"use client"

import { useRouter } from "next/navigation";

export default function Redirect() {
  const router = useRouter();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-slate-100">
      <p className="text-lg font-semibold">You are not authorized to view this page.</p>
      <button onClick={() => router.push("/psw")} className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600">Enter password</button>
    </div>
  );
}