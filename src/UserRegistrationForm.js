import React, { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  gender: 'male',
  newsletter: false,
  age: '',
  bio: ''
};

function UserRegistrationForm() {
  const [formData, setFormData] = useState(initialState);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setFormData(initialState);
    setSubmittedData(null);
  };

  return (
    <section className="form-section">
      <h2>Задание 1: UserRegistrationForm</h2>
      <p className="section-desc">Базовая управляемая форма регистрации (useState)</p>

      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="field">
          <label className="field-label" htmlFor="reg-name">Имя</label>
          <input
            id="reg-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Введите имя"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="user@example.com"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="reg-password">Пароль</label>
          <input
            id="reg-password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Введите пароль"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="reg-confirm">Подтверждение пароля</label>
          <input
            id="reg-confirm"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Повторите пароль"
          />
        </div>

        <div className="field">
          <span className="field-label">Пол</span>
          <div className="radio-group">
            <label className="option-label">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
              />
              Мужской
            </label>
            <label className="option-label">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleChange}
              />
              Женский
            </label>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="reg-age">Возраст</label>
          <select
            id="reg-age"
            name="age"
            value={formData.age}
            onChange={handleChange}
          >
            <option value="">Выберите возрастную группу</option>
            <option value="under-18">До 18 лет</option>
            <option value="18-25">18–25 лет</option>
            <option value="26-35">26–35 лет</option>
            <option value="36-50">36–50 лет</option>
            <option value="50+">Старше 50 лет</option>
          </select>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="reg-bio">О себе</label>
          <textarea
            id="reg-bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Кратко расскажите о себе..."
          />
        </div>

        <label className="option-label">
          <input
            type="checkbox"
            name="newsletter"
            checked={formData.newsletter}
            onChange={handleChange}
          />
          Подписаться на рассылку
        </label>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Зарегистрироваться</button>
          <button type="button" onClick={handleReset}>Очистить</button>
        </div>
      </form>

      {submittedData && (
        <div className="output success">
          Отправленные данные:
          {'\n'}
          {JSON.stringify(
            {
              ...submittedData,
              password: submittedData.password ? '***' : '',
              confirmPassword: submittedData.confirmPassword ? '***' : ''
            },
            null,
            2
          )}
        </div>
      )}
    </section>
  );
}

export default UserRegistrationForm;