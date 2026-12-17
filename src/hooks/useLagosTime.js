import { useEffect, useState } from "react";

const format = (tz) =>
  new Date().toLocaleTimeString("en-US", {
    timeZone: tz,
    hour: "numeric",
    minute: "2-digit",
  });

// Live clock for the footer, ticks every 30s.
export default function useLagosTime(tz = "Africa/Lagos") {
  const [time, setTime] = useState(() => format(tz));

  useEffect(() => {
    const id = setInterval(() => setTime(format(tz)), 30_000);
    return () => clearInterval(id);
  }, [tz]);

  return time;
}
