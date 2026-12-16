// TODO 5: import useState and useEffect from "react"
import { useState, useEffect } from "react";

// TODO 5: Make this clock tick every second.
//   1. Store the current time in state: const [now, setNow] = useState(new Date());
//   2. In a useEffect with an EMPTY dependency array, start a setInterval
//      that calls setNow(new Date()) every 1000 ms.
//   3. Return a cleanup function that calls clearInterval(id).
export default function LiveClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
  const id = setInterval(() => {
    setNow(new Date());
  }, 1000);

  return () => clearInterval(id);
}, []);

  return (
    <div className="clock">
      <span className="clock-time">{now.toLocaleTimeString()}</span>
      <span className="clock-date">
        {now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
      </span>
    </div>
  );
}
