import React, { useRef, useState } from 'react';

function ContactFormUncontrolled() {
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const topicRef = useRef(null);
  const messageRef = useRef(null);
  const copyRef = useRef(null);

  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = {
      name: nameRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      topic: topicRef.current.value,
      message: messageRef.current.value.trim(),
      sendCopy: copyRef.current.checked
    };

    if (!data.name || !data.email || !data.message) {
      setErrorMessage('Заполните имя, email и текст сообщения.');
      setResult(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setErrorMessage('Укажите корректный email.');
      setResult(null);
      emailRef.current.focus();
      return;
    }

    setErrorMessage('');
    setResult(data);
    formRef.current.reset();
  };

  const handleClear = () => {
    formRef.current.reset();
    setErrorMessage('');
    setResult(null);
  };

  return (
    <section className="form-section full-width">
      <h2>Задание 3: ContactFormUncontrolled</h2>
      <p className="section-desc">Форма обратной связи на неуправляемых компонентах (useRef)</p>

      <form ref={formRef} className="form-stack" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="field-label" htmlFor="contact-name">Имя</label>
          <input
            id="contact-name"
            type="text"
            ref={nameRef}
            defaultValue=""
            placeholder="Ваше имя"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="contact-email">Email для ответа</label>
          <input
            id="contact-email"
            type="email"
            ref={emailRef}
            defaultValue=""
            placeholder="user@example.com"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="contact-topic">Тема обращения</label>
          <select id="contact-topic" ref={topicRef} defaultValue="question">
            <option value="question">Общий вопрос</option>
            <option value="bug">Сообщение об ошибке</option>
            <option value="suggestion">Предложение по улучшению</option>
          </select>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="contact-message">Сообщение</label>
          <textarea
            id="contact-message"
            ref={messageRef}
            defaultValue=""
            placeholder="Опишите ваш вопрос..."
          />
        </div>

        <label className="option-label">
          <input type="checkbox" ref={copyRef} defaultChecked={false} />
          Отправить копию обращения на мой email
        </label>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Отправить сообщение</button>
          <button type="button" onClick={handleClear}>Очистить</button>
        </div>
      </form>

      {errorMessage && <div className="output error">{errorMessage}</div>}

      {result && (
        <div className="output success">
          Сообщение получено через refs:
          {'\n'}
          {JSON.stringify(result, null, 2)}
        </div>
      )}
    </section>
  );
}

export default ContactFormUncontrolled;