"use client";

import { useEffect, useState } from "react";
import { kanpurClock, type Clock } from "./queue";

/** The time in Kanpur. Null in the prebuilt page, because the build cannot know when it is read. */
export function useNow() {
  const [now, setNow] = useState<Clock | null>(null);
  useEffect(() => {
    const read = () => setNow(kanpurClock());
    read();
    const timer = setInterval(read, 10_000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
