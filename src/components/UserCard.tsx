import type { User } from "../interfaces/User";

interface Props {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserCard({ user, onEdit, onDelete }: Props) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>📧 {user.email}</p>
      <p>📱 {user.phone || "-"}</p>
      <p>🏢 {user.company || "-"}</p>
      <div className="actions">
        <button onClick={() => onEdit(user)}>✏️ Düzenle</button>
        <button className="danger" onClick={() => onDelete(user.id)}>🗑️ Sil</button>
      </div>
    </div>
  );
}