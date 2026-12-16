// TODO 3: Compute the values below from the props.
//   absent = total - present
//   rate   = (present / total) * 100   (show it with rate.toFixed(1))
// Do NOT store absent or rate in state. They can be calculated.
export default function AttendanceSummary({ present, total }) {
  const absent = total - present;
  const rate = ((present / total) * 100).toFixed(1);
  return (
    <section className="summary" aria-label="Attendance summary">
      <div className="stat stat-present">
        <span className="stat-value">{present}</span>
        <span className="stat-label">Present</span>
      </div>
      <div className="stat">
        <span className="stat-value">{absent}</span>
        <span className="stat-label">Absent</span>
      </div>
      <div className="stat">
        <span className="stat-value">{rate}%</span>
        <span className="stat-label">Attendance rate</span>
      </div>

      <div className="meter" role="progressbar" aria-label="Attendance rate">
        <div className="meter-fill" style={{ width: `${rate}%` }} />
      </div>
      <p className="meter-caption">
        {present} of {total} students present
      </p>
    </section>
  );
}
