import { useState } from 'react';

import type { CurrentUser } from './types';
import AdminPanel from './components/AdminPanel';
import { withAuthorization } from './hoc/withAuthorization';

import './App.css';

const AuthorizedAdminPanel = withAuthorization(AdminPanel, ['admin']);

function App() {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);

  const loginAsAdmin = () => {
    setCurrentUser({
      roles: ['admin', 'user'],
    });
  };

  const loginAsUser = () => {
    setCurrentUser({
      roles: ['user'],
    });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <main className="app">
      <h1>Контроль доступа через HOC</h1>

      <p>Выберите пользователя:</p>

      <div className="buttons">
        <button type="button" onClick={loginAsAdmin}>
          Администратор
        </button>

        <button type="button" onClick={loginAsUser}>
          Пользователь
        </button>

        <button type="button" onClick={logout}>
          Гость
        </button>
      </div>

      <AuthorizedAdminPanel
        currentUser={currentUser}
        title="Административная панель"
        description="Добро пожаловать в защищённый раздел!"
      />
    </main>
  );
}

export default App;
