// TODO 1: import useState and useEffect from "react"
import { useState, useEffect } from "react";
import AttendanceControls from "./components/AttendanceControls.jsx";
import AttendanceSummary from "./components/AttendanceSummary.jsx";
import LiveClock from "./components/LiveClock.jsx";

const TOTAL = 40;

export default function App() {
  // TODO 1: Replace the line below with a state variable named `present` that starts at 0.
  //         const [present, setPresent] = useState(0);
const [present, setPresent] = useState(0);

 // TODO 2: Write handleAdd and handleRemove.
const handleAdd = () => {
  setPresent((prev) => Math.min(prev + 1, TOTAL));
};

const handleRemove = () => {
  setPresent((prev) => Math.max(prev - 1, 0));
};

const handleReset = () => {
  setPresent(() => 0);
};

  // TODO 4: Add a useEffect that sets document.title to "Present: X/40"
  //         every time `present` changes. Remember the dependency array!

  // BONUS: Write handleReset using the functional update form.

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <p className="course">WST 2 · Hands-On Activity 1</p>
          <h1>Attendance Tracker</h1>
          <p className="subtitle">Class size: {TOTAL} students</p>
        </div>
        <LiveClock />
      </header>

      <AttendanceSummary present={present} total={TOTAL} />

      {/* TODO 2: Pass your handler functions as props:
          onAdd={handleAdd}  onRemove={handleRemove}  onReset={handleReset} */}
     <AttendanceControls
  present={present}
  total={TOTAL}
  onAdd={handleAdd}
  onRemove={handleRemove}
  onReset={handleReset}
/>
    </main>
  );
}
