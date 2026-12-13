import type { User } from "../interfaces/User";

interface ApiUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: { name: string };
}

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("API hatası");

  const data: ApiUser[] = await res.json();
  return data.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    company: u.company.name,
    source: "api",
  }));
}