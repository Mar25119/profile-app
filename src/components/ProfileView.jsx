import { Link } from 'react-router-dom';
import SkillList from './SkillList.jsx';

export default function ProfileView({ profile }) {
  return (
    <div className="card profile-card">
      <div className="profile-top">
        <img
          src={profile.avatar}
          alt="Аватар"
          className="avatar"
          onError={(e) => {
            e.target.src = 'https://i.pravatar.cc/200?img=0';
          }}
        />
        <div className="profile-info">
          <h2 className="profile-name">{profile.name}</h2>
          <p className="profile-meta">
            Возраст: <span>{profile.age}</span>
          </p>
          <p className="profile-meta">
            Город: <span>{profile.city}</span>
          </p>
        </div>
      </div>

      <section className="skills-section">
        <h3>Навыки</h3>
        <SkillList skills={profile.skills} readonly />
      </section>

      <div className="card-actions">
        <Link to="/profile/edit" className="btn btn-primary">
          ✏️ Редактировать
        </Link>
      </div>
    </div>
  );
}