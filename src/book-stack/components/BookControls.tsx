export function BookControls({ onTurn, onClose, onReadProjects, onReadExperience, onReadAbout, onReadSkills, onReadContact }: {
  onTurn: () => void;
  onClose: () => void;
  onReadProjects?: () => void;
  onReadExperience?: () => void;
  onReadAbout?: () => void;
  onReadSkills?: () => void;
  onReadContact?: () => void;
}) {
  return (
    <div className="book-stack__tools">
      <button type="button" onClick={onTurn}>Turn over</button>
      <button type="button" onClick={onClose}>Put it back</button>
      {onReadProjects && <button type="button" onClick={onReadProjects}>Read Projects</button>}
      {onReadExperience && <button type="button" onClick={onReadExperience}>Read Experience</button>}
      {onReadAbout && <button type="button" onClick={onReadAbout}>Read About</button>}
      {onReadSkills && <button type="button" onClick={onReadSkills}>Read Skills</button>}
      {onReadContact && <button type="button" onClick={onReadContact}>Read Contact</button>}
    </div>
  );
}
