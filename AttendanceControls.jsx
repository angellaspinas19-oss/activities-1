// TODO 2: Receive the callbacks from App through props:
//         ({ present, total, onAdd, onRemove, onReset })
// This component must NOT have its own state. It only calls the functions it receives.
export default function AttendanceControls({ present, total, onAdd, onRemove, onReset }) {
  return (
    <section className="controls" aria-label="Attendance controls">
      {/* TODO 2: add onClick={onAdd} and disable the button when present >= total */}
      <button
  className="btn btn-primary"
  onClick={onAdd}
  disabled={present >= total}
>
  + Present
</button>

      {/* TODO 2: add onClick={onRemove} and disable the button when present <= 0 */}
      <button
  className="btn"
  onClick={onRemove}
  disabled={present <= 0}
>
  − Present
</button>

      {/* BONUS: add onClick={onReset} */}
      <button className="btn btn-reset" onClick={onReset}>
  Reset
</button>
    </section>
  );
}
