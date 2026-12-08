"use client";

import { useSyncExternalStore } from "react";
import { plus } from "@/data/plus";

const DAY = 86_400_000;

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

const minuteNow = () => Math.floor(Date.now() / 60_000);
const noTime = () => null;

export function unlockLabel(days: number): string {
  if (days <= 0) return "Unlocks today";
  if (days === 1) return "Unlocks in 1 day";
  return `Unlocks in ${days} days`;
}

export function daysUntil(date: string, nowMs: number): number {
  return Math.max(0, Math.ceil((new Date(`${date}T00:00:00`).getTime() - nowMs) / DAY));
}

export function UnlocksIn({ date }: { date?: string }) {
  const minute = useSyncExternalStore(subscribe, minuteNow, noTime);
  if (!date) return <span className="text-action-hover">{unlockLabel(plus.earlyDays)}</span>;
  if (minute === null) return <span className="invisible text-action-hover">{unlockLabel(plus.earlyDays)}</span>;
  return <span className="text-action-hover">{unlockLabel(daysUntil(date, minute * 60_000))}</span>;
}
