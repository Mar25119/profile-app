import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProfileView from './components/ProfileView.jsx';
import ProfileEdit from './components/ProfileEdit.jsx';

const INITIAL_PROFILE = {
  name: 'Иван Петров',
  age: 28,
  city: 'Москва',
  avatar: 'https://i.pravatar.cc/200?img=12',
  skills: ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS'],
};

export default function App() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const saveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
  };

  return (
    <div className={`app ${theme}`}>
      <header className="app-header">
        <h1 className="app-title">Личный кабинет</h1>
        <button className="theme-btn" onClick={toggleTheme}>
          Тема: {theme === 'light' ? '☀️ Светлая' : '🌙 Тёмная'}
        </button>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/profile" replace />} />
          <Route path="/profile" element={<ProfileView profile={profile} />} />
          <Route
            path="/profile/edit"
            element={<ProfileEdit profile={profile} onSave={saveProfile} />}
          />
        </Routes>
      </main>
    </div>
  );
}