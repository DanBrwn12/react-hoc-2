import type { AuthorizationProps } from '../types';

interface AdminPanelProps extends AuthorizationProps {
  title: string;
  description: string;
}

function AdminPanel({ currentUser, title, description }: AdminPanelProps) {
  return (
    <div className="admin-panel">
      <h2>{title}</h2>

      <p>{description}</p>

      <p>Роли пользователя:</p>

      <ul>
        {currentUser?.roles.map((role) => {
          return <li key={role}>{role}</li>;
        })}
      </ul>
    </div>
  );
}

export default AdminPanel;
