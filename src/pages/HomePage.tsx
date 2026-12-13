import { useEffect, useState } from "react";
import type { User } from "../interfaces/User";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import { fetchUsers } from "../utils/api";
import { loadUsers, saveUsers } from "../utils/storage";

export default function HomePage() {
  const [users, setUsers] = useState<User[] | null>(() => loadUsers());
  const [editing, setEditing] = useState<User | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (users === null) {
      fetchUsers()
        .then(setUsers)
        .catch(() => setError("Kullanıcılar alınamadı. Sayfayı yenileyin."));
    } else {
      saveUsers(users);
    }
  }, [users]);

  function handleRefresh() {
    if (confirm("Yerel değişiklikler silinecek. Emin misiniz?")) {
      setEditing(null);
      setUsers(null);
    }
  }

  function handleSave(user: User) {
    setUsers((prev) => {
      const list = prev ?? [];
      return list.some((u) => u.id === user.id)
        ? list.map((u) => (u.id === user.id ? user : u))
        : [...list, user];
    });
    setEditing(null);
  }

  function handleEdit(user: User) {
    setEditing(user);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: number) {
    if (!confirm("Kullanıcı silinsin mi?")) return;
    setUsers((prev) => (prev ?? []).filter((u) => u.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  if (error) return <p className="status">{error}</p>;
  if (users === null) return <p className="status">Yükleniyor...</p>;

  const apiCount = users.filter((u) => u.source === "api").length;

  return (
    <main>
      <header>
        <div>
          <h1>Kullanıcı Yönetimi</h1>
          <p>Kişileri ekleyin, düzenleyin ve silin</p>
        </div>
        <button onClick={handleRefresh}>🔄 API'den Yenile</button>
      </header>

      <div className="stats">
        <div><strong>{users.length}</strong> Toplam</div>
        <div><strong>{apiCount}</strong> API'den gelen</div>
        <div><strong>{users.length - apiCount}</strong> Lokal eklenen</div>
      </div>

      <div className="layout">
        <UserForm
          key={editing?.id ?? "new"}
          editing={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
        <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />
      </div>
    </main>
  );
}