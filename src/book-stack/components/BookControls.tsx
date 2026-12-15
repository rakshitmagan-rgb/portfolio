export function BookControls({ onTurn, onClose, onReadAbout }: {
  onTurn: () => void;
  onClose: () => void;
  onReadAbout?: () => void;
}) {
  return (
    <div className="book-stack__tools">
      <button type="button" onClick={onTurn}>Turn over</button>
      <button type="button" onClick={onClose}>Put it back</button>
      {onReadAbout && <button type="button" onClick={onReadAbout}>Read About</button>}
    </div>
  );
}
