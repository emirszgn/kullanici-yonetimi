import { useState, type ComponentProps } from "react";
import type { User } from "../interfaces/User";

interface Props {
  editing: User | null;
  onSave: (user: User) => void;
  onCancel: () => void;
}

export default function UserForm({ editing, onSave, onCancel }: Props) {
  const [form, setForm] = useState({
    name: editing?.name ?? "",
    email: editing?.email ?? "",
    phone: editing?.phone ?? "",
    company: editing?.company ?? "",
  });

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    onSave({
      ...form,
      id: editing?.id ?? Date.now(),
      source: editing?.source ?? "local",
    });
    setForm({ name: "", email: "", phone: "", company: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editing ? "✏️ Kullanıcıyı Güncelle" : "➕ Yeni Kullanıcı Ekle"}</h2>
      <input placeholder="Ad Soyad *" required value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email *" type="email" required value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Telefon" value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="Şirket" value={form.company}
        onChange={(e) => setForm({ ...form, company: e.target.value })} />
      <button type="submit">{editing ? "Güncelle" : "Kullanıcı Ekle"}</button>
      {editing && <button type="button" onClick={onCancel}>Vazgeç</button>}
    </form>
  );
}