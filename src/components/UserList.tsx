import type { User } from "../interfaces/User";
import UserCard from "./UserCard";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserList({ users, onEdit, onDelete }: Props) {
  if (users.length === 0) {
    return <p>Henüz kullanıcı yok.</p>;
  }

  return (
    <section>
      <h2>👥 Kullanıcı Listesi</h2>
      {users.map((user) => (
        <UserCard key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </section>
  );
}