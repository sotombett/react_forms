import React from 'react';
import './App.css';
import UserRegistrationForm from './UserRegistrationForm';
import UserRegistrationFormWithValidation from './UserRegistrationFormWithValidation';
import ContactFormUncontrolled from './ContactFormUncontrolled';

function App() {
  return (
    <div className="App">
      <div className="container">
        <header className="App-header">
          <h1>Практическая работа 17: Работа с формами в React</h1>
          <p>Управляемые компоненты, валидация данных и неуправляемые формы на useRef</p>
        </header>

        <main className="forms-grid">
          <UserRegistrationForm />
          <UserRegistrationFormWithValidation />
          <ContactFormUncontrolled />
        </main>

        <footer className="App-footer">
          <p>Практическая работа №17 — React Forms</p>
        </footer>
      </div>
    </div>
  );
}

export default App;