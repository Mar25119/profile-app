export default function SkillList({ skills, onRemove, readonly = false }) {
  if (!skills || skills.length === 0) {
    return <p className="empty">Навыки не указаны</p>;
  }

  return (
    <ul className="skill-list">
      {skills.map((skill, index) => (
        <li key={index} className="skill-item">
          <span className="skill-text">{skill}</span>
          {!readonly && (
            <button
              type="button"
              className="skill-remove"
              onClick={() => onRemove(index)}
              aria-label={`Удалить ${skill}`}
            >
              ✕
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}