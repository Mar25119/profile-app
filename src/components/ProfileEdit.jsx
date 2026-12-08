import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import SkillList from './SkillList.jsx';

export default function ProfileEdit({ profile, onSave }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: profile.name,
    age: profile.age,
    city: profile.city,
    avatar: profile.avatar,
  });
  const [skills, setSkills] = useState([...profile.skills]);
  const [newSkill, setNewSkill] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, avatar: 'Нужно выбрать изображение' }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, avatar: 'Файл больше 2 МБ' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((prev) => ({ ...prev, avatar: ev.target.result }));
      setErrors((prev) => ({ ...prev, avatar: '' }));
    };
    reader.readAsDataURL(file);
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) {
      setErrors((prev) => ({ ...prev, newSkill: 'Навык уже есть в списке' }));
      return;
    }
    setSkills([...skills, trimmed]);
    setNewSkill('');
    setErrors((prev) => ({ ...prev, newSkill: '' }));
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Имя обязательно';
    const ageNum = Number(form.age);
    if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
      errs.age = 'Возраст — целое число от 1 до 120';
    }
    if (!form.city.trim()) errs.city = 'Укажите город';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave({ ...form, age: Number(form.age), skills });
    navigate('/profile');
  };

  return (
    <form className="card edit-form" onSubmit={handleSubmit} noValidate>
      <h2>Редактирование профиля</h2>

      {/* ===== Превью аватара ===== */}
      <div className="avatar-editor">
        <img
          src={form.avatar || 'https://i.pravatar.cc/200?img=0'}
          alt="Превью"
          className="avatar-preview"
          onError={(e) => { e.target.src = 'https://i.pravatar.cc/200?img=0'; }}
        />
        <div className="avatar-controls">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
             Загрузить файл
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <small className="hint">JPG, PNG, GIF до 2 МБ</small>
        </div>
        {errors.avatar && <span className="error">{errors.avatar}</span>}
      </div>

      <div className="field">
        <label htmlFor="name">Имя</label>
        <input
          id="name" name="name" type="text"
          value={form.name} onChange={handleChange}
          className={errors.name ? 'invalid' : ''}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="age">Возраст</label>
        <input
          id="age" name="age" type="number" min="1" max="120"
          value={form.age} onChange={handleChange}
          className={errors.age ? 'invalid' : ''}
        />
        {errors.age && <span className="error">{errors.age}</span>}
      </div>

      <div className="field">
        <label htmlFor="city">Город</label>
        <input
          id="city" name="city" type="text"
          value={form.city} onChange={handleChange}
          className={errors.city ? 'invalid' : ''}
        />
        {errors.city && <span className="error">{errors.city}</span>}
      </div>

      <div className="field">
        <label htmlFor="avatar">Или URL аватара</label>
        <input
          id="avatar" name="avatar" type="url"
          value={form.avatar.startsWith('data:') ? '' : form.avatar}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <div className="field">
        <label>Навыки</label>
        <SkillList skills={skills} onRemove={removeSkill} />
        <div className="skill-add">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Новый навык"
            onKeyDown={(e) => {
              if (e.key === 'Enter') { e.preventDefault(); addSkill(); }
            }}
            className={errors.newSkill ? 'invalid' : ''}
          />
          <button type="button" className="btn btn-secondary" onClick={addSkill}>
            + Добавить
          </button>
        </div>
        {errors.newSkill && <span className="error">{errors.newSkill}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">💾 Сохранить</button>
        <button type="button" className="btn btn-ghost" onClick={() => navigate('/profile')}>
          Отмена
        </button>
      </div>
    </form>
  );
}