import React, { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  gender: '',
  newsletter: false,
  age: '',
  bio: ''
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Имя обязательно для заполнения';
  }

  if (!values.email.trim()) {
    errors.email = 'Email обязателен для заполнения';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Введите корректный email';
  }

  if (!values.password) {
    errors.password = 'Пароль обязателен для заполнения';
  } else if (values.password.length < 8) {
    errors.password = 'Пароль должен содержать минимум 8 символов';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Подтвердите пароль';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Пароли не совпадают';
  }

  if (!values.gender) {
    errors.gender = 'Выберите пол';
  }

  if (!values.age) {
    errors.age = 'Выберите возрастную группу';
  }

  if (!values.bio.trim()) {
    errors.bio = 'Поле «О себе» обязательно для заполнения';
  }

  return errors;
}

function UserRegistrationFormWithValidation() {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextData = {
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    };

    setFormData(nextData);
    setSubmittedData(null);

    if (touched[name] || errors[name]) {
      setErrors(validateForm(nextData));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(formData));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
      gender: true,
      age: true,
      bio: true
    });

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedData(null);
      return;
    }

    setSubmittedData(formData);
  };

  const handleReset = () => {
    setFormData(initialState);
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  const showError = (field) => Boolean(touched[field] && errors[field]);

  return (
    <section className="form-section">
      <h2>Задание 2: UserRegistrationFormWithValidation</h2>
      <p className="section-desc">Управляемая форма с валидацией всех обязательных полей</p>

      <form className="form-stack" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="field-label" htmlFor="val-name">
            Имя<span className="required-mark">*</span>
          </label>
          <input
            id="val-name"
            type="text"
            name="name"
            className={showError('name') ? 'input-error' : ''}
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Введите имя"
          />
          {showError('name') && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="val-email">
            Email<span className="required-mark">*</span>
          </label>
          <input
            id="val-email"
            type="email"
            name="email"
            className={showError('email') ? 'input-error' : ''}
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="user@example.com"
          />
          {showError('email') && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="val-password">
            Пароль (мин. 8 символов)<span className="required-mark">*</span>
          </label>
          <input
            id="val-password"
            type="password"
            name="password"
            className={showError('password') ? 'input-error' : ''}
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Минимум 8 символов"
          />
          {showError('password') && <span className="field-error">{errors.password}</span>}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="val-confirm">
            Подтверждение пароля<span className="required-mark">*</span>
          </label>
          <input
            id="val-confirm"
            type="password"
            name="confirmPassword"
            className={showError('confirmPassword') ? 'input-error' : ''}
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Повторите пароль"
          />
          {showError('confirmPassword') && (
            <span className="field-error">{errors.confirmPassword}</span>
          )}
        </div>

        <div className="field">
          <span className="field-label">
            Пол<span className="required-mark">*</span>
          </span>
          <div className="radio-group">
            <label className="option-label">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
                onBlur={handleBlur}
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
                onBlur={handleBlur}
              />
              Женский
            </label>
          </div>
          {showError('gender') && <span className="field-error">{errors.gender}</span>}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="val-age">
            Возраст<span className="required-mark">*</span>
          </label>
          <select
            id="val-age"
            name="age"
            className={showError('age') ? 'input-error' : ''}
            value={formData.age}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Выберите возрастную группу</option>
            <option value="under-18">До 18 лет</option>
            <option value="18-25">18–25 лет</option>
            <option value="26-35">26–35 лет</option>
            <option value="36-50">36–50 лет</option>
            <option value="50+">Старше 50 лет</option>
          </select>
          {showError('age') && <span className="field-error">{errors.age}</span>}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="val-bio">
            О себе<span className="required-mark">*</span>
          </label>
          <textarea
            id="val-bio"
            name="bio"
            className={showError('bio') ? 'input-error' : ''}
            value={formData.bio}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Расскажите о себе..."
          />
          {showError('bio') && <span className="field-error">{errors.bio}</span>}
        </div>

        <label className="option-label">
          <input
            type="checkbox"
            name="newsletter"
            checked={formData.newsletter}
            onChange={handleChange}
          />
          Подписаться на рассылку (необязательно)
        </label>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Проверить и отправить</button>
          <button type="button" onClick={handleReset}>Сбросить</button>
        </div>
      </form>

      {submittedData && (
        <div className="output success">
          Валидация пройдена. Пользователь зарегистрирован:
          {'\n'}
          {JSON.stringify(
            {
              name: submittedData.name.trim(),
              email: submittedData.email.trim(),
              gender: submittedData.gender,
              age: submittedData.age,
              newsletter: submittedData.newsletter,
              bio: submittedData.bio.trim()
            },
            null,
            2
          )}
        </div>
      )}
    </section>
  );
}

export default UserRegistrationFormWithValidation;